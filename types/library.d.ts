import { VNode } from 'vue'

declare interface globalPropertiesType {
  $baseLoading(index: string | undefined, text: string): void
  $baseColorfullLoading(index: number | undefined, text: string): void
  $baseMessage(
    message: string | VNode,
    type: 'success' | 'warning' | 'info' | 'error',
    customClass: string,
    dangerouslyUseHTMLString: boolean
  ): void
  $baseMessage(
    message: string | VNode,
    type: 'success' | 'warning' | 'info' | 'error',
    customClass: string,
    dangerouslyUseHTMLString: boolean
  ): void
  $baseAlert(
    content: string | VNode,
    title: string,
    callback: (() => unknown) | undefined
  ): void
  $baseConfirm(
    content: string | VNode,
    title: string,
    callback1: any,
    callback2: any,
    confirmButtonText: string,
    cancelButtonText: string
  ): void
  $baseNotify(
    message: string,
    title: string,
    type: 'success' | 'warning' | 'info' | 'error',
    position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left',
    duration: number
  ): void
  $baseTableHeight(formType: number | unknown): number
  $pub(...args: any[]): void
  $sub(): void
  $unsub(): void
}
