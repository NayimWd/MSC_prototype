import { getDict } from "@/lib/lang-server";
import { getTickerNotices } from "@/lib/api";
import { NoticeMarquee } from "./notice-marquee";

export async function NoticeTicker() {
  const { lang, t } = await getDict();
  const notices = await getTickerNotices(6);
  if (notices.length === 0) return null;

  return (
    <NoticeMarquee
      items={notices.map((n) => ({ id: n.id, title: n.title[lang], urgent: !!n.urgent }))}
      label={t.nav.notices}
      urgentLabel={t.common.urgent}
      pauseLabel={lang === "bn" ? "থামান" : "Pause"}
      playLabel={lang === "bn" ? "চালু করুন" : "Play"}
    />
  );
}
