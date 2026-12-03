/**
 * 页面可见性上报：`POST /page-visible` 把「这个 DSH 页面是否被看见」写进宿主内存。
 *
 * 只做协议校验与一次写入；过期判定在 PageVisibilityStore，消费在宿主周期拍。
 * 不校验 pet / surface：这条上报是页面级的，与哪只宠物、哪一端被判可见无关。
 * @module dsh-pet/src/host/routes/visibility
 */
import { type RouteResult } from '../http.ts';
import type { PetRouteDeps, RouteInput } from './types.ts';
import { failResult, invalidJson, methodNotAllowed, okResult } from './result.ts';

/** 页面可见性领域：未命中返回 undefined，命中返回应答。 */
export async function handleVisibilityRoutes(deps: PetRouteDeps, input: RouteInput): Promise<RouteResult | undefined> {
  const { body, method, rest } = input;
  if (rest === 'page-visible') {
    if (method !== 'POST') return methodNotAllowed();
    let parsed: unknown;
    try {
      parsed = JSON.parse(body ?? '');
    } catch {
      return invalidJson();
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return invalidJson();
    const { pageId, sequence, visible } = parsed as { pageId?: unknown; sequence?: unknown; visible?: unknown };
    if (typeof visible !== 'boolean') return failResult('bad-request', 'visible 必须是布尔');
    if (typeof pageId !== 'string' || !/^[0-9a-f]{32}$/.test(pageId)) {
      return failResult('bad-request', 'pageId 必须是 32 位十六进制标识');
    }
    if (typeof sequence !== 'number' || !Number.isSafeInteger(sequence) || sequence < 1) {
      return failResult('bad-request', 'sequence 必须为正安全整数');
    }
    const before = deps.pageVisibility.read().visible;
    deps.pageVisibility.set(pageId, sequence, visible);
    const after = deps.pageVisibility.read().visible;
    // 心跳约每 20s 一次：只有翻转才进 info，没变化只进 debug（默认不落盘），否则一天就是几千行噪音。
    if (before === after) deps.log.debug('[dsh-pet] 页面可见性心跳：' + (after ? '可见' : '不可见'));
    else deps.log.info('[dsh-pet] 页面可见性 → ' + (after ? '可见' : '不可见') + '（网页端上报）');
    return okResult({ ok: true, visible });
  }
  return undefined;
}
