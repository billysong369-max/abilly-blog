// 发布时间显示：带时间的文章显示到分钟（Asia/Shanghai），
// 只有日期的旧文章只显示日期，不编造时间。
export function formatPubDate(date: Date, hasTime: boolean): string {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    ...(hasTime
      ? { hour: '2-digit', minute: '2-digit', hour12: false }
      : {}),
  }).formatToParts(date);
  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? '';
  const base = `${get('year')}-${get('month')}-${get('day')}`;
  if (!hasTime) return base;
  // hour12:false 在部分环境午夜会返回 "24"，归一化为 "00"
  const hour = get('hour') === '24' ? '00' : get('hour');
  return `${base} ${hour}:${get('minute')}`;
}
