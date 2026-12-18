// donalingo trên Android: không có máy chủ Node, nên trả lời các lệnh /api/* ngay trong ứng dụng
// giống "bản cá nhân" (DONALINGO_SINGLE=1). Tiến độ và tên người học lưu trong localStorage của ứng dụng.
(function () {
  var USER = { id: 'ban', username: 'ban', role: 'member', status: 'approved', createdAt: '2026-01-01T00:00:00.000Z' };
  var PROGRESS = 'donalingo-mobile-progress', PROFILE = 'donalingo-mobile-profile';
  var read = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  var write = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  var profile = function () { return read(PROFILE) || {}; };
  var user = function () { return Object.assign({ name: profile().name || 'Bạn' }, USER); };
  var reply = function (status, body) {
    return Promise.resolve(new Response(body === undefined ? '' : JSON.stringify(body), { status: status, headers: { 'Content-Type': 'application/json; charset=utf-8' } }));
  };
  var realFetch = window.fetch.bind(window);

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var path; try { path = new URL(url, location.href).pathname; } catch (e) { path = url; }
    if (path.indexOf('/api/') !== 0) return realFetch(input, init);
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var body = function () { try { return JSON.parse((init && init.body) || '{}'); } catch (e) { return {}; } };

    if (path === '/api/me') { var pf = profile(); return reply(200, { ok: true, single: true, named: !!(pf.name || pf.skipped), user: user(), pending: 0 }); }
    if (path === '/api/progress' && method === 'GET') { var p = read(PROGRESS); return p ? reply(200, p) : reply(404, { ok: false, error: 'Chưa có tiến độ' }); }
    if (path === '/api/progress' && method === 'PUT') return write(PROGRESS, body()) ? reply(200, { ok: true }) : reply(507, { ok: false, error: 'Bộ nhớ đầy' });
    if (path === '/api/profile' && method === 'PUT') {
      var d = body(), cur = profile();
      if (d.skip === true) { cur.skipped = true; write(PROFILE, cur); return reply(200, { ok: true, user: user() }); }
      var name = String(d.name || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 40);
      if (!name) return reply(400, { ok: false, error: 'Hãy nhập tên của bạn' });
      cur.name = name; write(PROFILE, cur);
      return reply(200, { ok: true, user: user() });
    }
    return reply(404, { ok: false, error: 'Bản điện thoại không dùng tài khoản' });
  };
})();
