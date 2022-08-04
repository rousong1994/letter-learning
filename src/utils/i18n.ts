export function translateTitle(title: string) {
  const { t, te } = useI18n()
  if (te(`vabI18n.${title}`)) return t(`vabI18n.${title}`)
  return title
}
