import _Content  from "./Content.svelte";
import { Dialog as _Dialog } from "bits-ui";

export namespace Dialog {
  export const Root = _Dialog.Root;
  export const Trigger = _Dialog.Trigger;
  export const Content = _Content;
}