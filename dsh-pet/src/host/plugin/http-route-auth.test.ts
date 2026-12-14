/** Private chat, image and voice routes use Host admission before dispatch. */
import assert from 'node:assert/strict';
import { IncomingMessage, ServerResponse } from 'node:http';
import { Socket } from 'node:net';
import { test } from 'node:test';
import { registerHttpRoute } from './http-route.ts';

for (const [path, method] of [
  ['state', 'GET'],
  ['%73tate', 'GET'],
  ['assistant-entry', 'GET'],
  ['%61ttachment?id=sha256:fixture', 'GET'],
  ['voice/voices', 'GET'],
  ['voice/speak', 'GET'],
  ['voice/hear', 'POST'],
  ['%76oice/hear', 'POST'],
  ['chat', 'GET'],
  ['chat/memory', 'GET'],
  ['todos', 'GET'],
  ['todos', 'POST'],
  ['%74odos/todo-1', 'PATCH'],
  ['todos/todo-1', 'DELETE'],
  ['sleep?pet=fixture', 'POST'],
  ['%77ake?pet=fixture', 'POST'],
  ['pet-avatar?root=fixture', 'POST'],
  ['%70et-avatar?root=fixture', 'POST'],
  ['focus-session', 'POST'],
  ['%66ocus-session', 'POST'],
]) {
  for (const rejection of [401, 403, undefined]) {
    test(`${method} ${path} admission ${rejection ?? 'accepted'} precedes dispatch`, async () => {
      let route: {
        auth?: string;
        handler: (req: IncomingMessage, res: ServerResponse) => Promise<void>;
      } | undefined;
      let dispatches = 0;
      registerHttpRoute(
        {
          effect: (fn: () => void) => fn(),
          webServer: { register: (candidate: NonNullable<typeof route>) => { route = candidate; } },
          connection: {
            get requestRejection(): never {
              return assert.fail('Request admission belongs to WebServer');
            },
          },
        },
        async () => {
          dispatches++;
          return { kind: 'text', status: 404, body: 'missing fixture image' };
        },
      );
      assert.ok(route);
      assert.equal(route.auth, 'required');
      const req = new IncomingMessage(new Socket());
      req.method = method;
      req.url = '/dsh-pet-7340/' + path;
      const res = new ServerResponse(req);
      if (rejection !== undefined) {
        // WebServer declines admission before invoking the registered handler.
        res.writeHead(rejection).end();
      } else {
        const pending = route.handler(req, res);
        req.push(null);
        await pending;
      }
      assert.equal(dispatches, rejection === undefined ? 1 : 0);
      assert.equal(res.statusCode, rejection ?? 404);
      assert.equal(res.writableEnded, true);
      req.destroy();
    });
  }
}
