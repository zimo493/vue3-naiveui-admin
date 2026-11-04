import { $t } from "@/utils";
import type { App, Directive } from "vue";

interface CopyHTMLElement extends HTMLElement {
  _copyText: string;
  _msg: string;
}

/**
 * 剪贴板 API 仅在 HTTPS 或 localhost 下可用，HTTP 访问时复制会被浏览器拒绝
 */
export function install(app: App) {
  const { isSupported, copy } = useClipboard();
  const permissionWrite = usePermission("clipboard-write");

  function clipboardEnable() {
    if (!isSupported.value) {
      window.$message.error($t("directive.nonsupportCopy"));

      return false;
    }

    if (permissionWrite.value !== "granted") {
      window.$message.error($t("directive.notAllowedCopy"));

      return false;
    }

    return true;
  }

  function handlerCopy(this: CopyHTMLElement) {
    if (!clipboardEnable()) return;
    copy(this._copyText)
      .then(() => window.$message.success(this._msg))
      .catch(() => window.$message.error($t("directive.copyFailed")));
  }

  function updateClipboard(el: CopyHTMLElement, text: string | { text: string; msg: string }) {
    el._copyText = typeof text === "string" ? text : text.text;
    el._msg = typeof text === "string" ? $t("directive.copySuccess") : text.msg;
    el.addEventListener("click", handlerCopy);
  }

  const copyDirective: Directive<CopyHTMLElement, string> = {
    mounted: (el, binding) => updateClipboard(el, binding.value),
    updated: (el, binding) => updateClipboard(el, binding.value),
    unmounted: (el) => el.removeEventListener("click", handlerCopy),
  };

  app.directive("copy", copyDirective);
}
