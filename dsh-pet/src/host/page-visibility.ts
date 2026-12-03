/**
 * 页面可见性闸门：承载 DSH 页面的窗口（浏览器标签或 DSH 桌面端）此刻是否有人看着。
 *
 * 唯一写入方是 `POST /dsh-pet-7340/page-visible`，读取方是宿主周期拍；判定只作用于
 * `display=web` 宠物的自动碎碎念与梦话。不落盘、不进 `/state` 快照——它是宿主内部的调度闸门，
 * 页面不需要读回。必须始终成立：没有页面持续上报就算没人看（默认 false），
 * 所以 DSH 启动后的第一拍不会先白烧一次模型。
 * @module dsh-pet/src/host/page-visibility
 */

/** 可见性的有效期（ms）：页面约每 20s 心跳一次，取 3 倍容错；超过即视为没人看。 */
export const PAGE_VISIBLE_TTL_MS = 60_000;

/** 一次读取的结论。 */
export interface PageVisibilityReading {
  /** 此刻是否算「有人看着」：上报可见且仍在有效期内。 */
  readonly visible: boolean;
  /** 不可见的原因是否是过期（曾上报可见、之后没有更新）；`false` 表示是页面主动上报的不可见。 */
  readonly expired: boolean;
}

/** 每个页面最近的回执；不可见状态保留到过期，以拦住同页迟到的心跳。 */
interface PageReport {
  readonly sequence: number;
  readonly visible: boolean;
  readonly updatedAtMs: number;
}

/** 汇总仍有有效可见回执的页面。读取时移除过期条目。 */
export class PageVisibilityStore {
  declare private readonly pages: Map<string, PageReport>;

  constructor() {
    this.pages = new Map();
  }

  /**
   * 记录同一页面的最新回执。
   * @param pageId - 页面实例标识。
   * @param sequence - 页面内的递增编号。
   * @param visible - 页面此刻是否被看见。
   * @param nowMs - 上报时刻；测试注入固定时钟。
   */
  set(pageId: string, sequence: number, visible: boolean, nowMs: number = Date.now()): void {
    const previous = this.pages.get(pageId);
    if (previous && sequence <= previous.sequence) return;
    this.pages.set(pageId, { sequence, visible, updatedAtMs: nowMs });
  }

  /**
   * 汇总页面可见性。
   * @param nowMs - 判定时刻；测试注入固定时钟。
   * @returns 任一页面仍然可见，以及是否因最后的可见回执过期而变为不可见。
   */
  read(nowMs: number = Date.now()): PageVisibilityReading {
    let visible = false;
    let expired = false;
    for (const [pageId, report] of this.pages) {
      if (nowMs - report.updatedAtMs >= PAGE_VISIBLE_TTL_MS) {
        this.pages.delete(pageId);
        expired ||= report.visible;
      } else {
        visible ||= report.visible;
      }
    }
    return { visible, expired: !visible && expired };
  }
}
