/* Chọn phong cách: 'bento' (mặc định, theme-bento.css) hoặc 'classic' (donalingo gốc, chỉ styles.css).
   Nạp trong <head> ngay sau thẻ link để không nháy giao diện. Lựa chọn lưu trong trình duyệt. */
(function () {
  var KEY = 'donalingo-style';
  var get = function () { try { return localStorage.getItem(KEY) || 'bento'; } catch (e) { return 'bento'; } };
  var apply = function (t) {
    var l = document.getElementById('themeBento');
    if (l) l.disabled = t !== 'bento';
    document.documentElement.dataset.style = t;
    var rs = document.querySelectorAll('input[name="uistyle"]');
    for (var i = 0; i < rs.length; i++) rs[i].checked = rs[i].value === t;
  };
  window.setUiStyle = function (t) { try { localStorage.setItem(KEY, t); } catch (e) {} apply(t); };
  apply(get());
  document.addEventListener('DOMContentLoaded', function () {
    apply(get());
    document.addEventListener('change', function (e) {
      if (e.target && e.target.name === 'uistyle') window.setUiStyle(e.target.value);
    });
  });
})();
