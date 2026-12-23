interface ChapterFourClarityAndWarmthProps {
  hasNextUnlocked: boolean;
  onUnlockNext: () => void;
}

export function ChapterFourClarityAndWarmth({
  hasNextUnlocked,
  onUnlockNext,
}: ChapterFourClarityAndWarmthProps) {
  return (
    <article id="chapter-4" className="letter-chapter chapter-fade-in">
      <div className="chapter-folio">
        <span className="folio-roman">CHAPTER IV</span>
        <span className="folio-rule" aria-hidden="true" />
        <span className="folio-page">第四纸 · 清醒与人味</span>
      </div>

      <h2 className="chapter-heading">没被喧嚣磨掉的清醒与人味</h2>

      <div className="prose-column">
        <p className="lead-paragraph">
          反驳完那一小处躲避，我想更认真地夸你一句：二零二六是格外吵闹的一年，新概念像潮水一样拍打着岸边，贩卖焦虑的声音此起彼伏，可你没有丢掉自己的定力。
        </p>
        <p>
          你见过太多被包装得金光闪闪的虚假狂欢，所以总能一眼拆穿那些夸大其词的叙事。你对真正的新工具抱有好奇，愿意亲手试、亲手搭，却从不盲目跪拜任何口号。这种既不保守、也不轻信的分寸，是十年工程训练与生活经验一起熬出来的清醒。
        </p>
      </div>

      <figure className="archival-clipping" aria-label="年度清醒摘录">
        <div className="clipping-tape" aria-hidden="true" />
        <span className="clipping-meta">ARCHIVAL NOTE · 站在真实世界一侧</span>
        <blockquote className="clipping-quote">
          “何不食肉糜。”
        </blockquote>
        <figcaption className="clipping-caption">
          当你在信息流里刷到有人居高临下地嘲讽普通人的收入时，你没有顺手滑走，也没有跟着起哄。你停下来，一笔一笔替普通人算了一遍柴米油盐的现实账，最后平静地写下了这五个字。能始终记得真实生活的重量，比拥有任何炫酷技能都更难得。
        </figcaption>
      </figure>

      <div className="prose-column">
        <p>
          更让我替你高兴的是，经历过职场的起落与技术的剧变，你身上最珍贵的“人味”一点也没有被磨平。
        </p>
        <p>
          你依然会在返乡凌晨为了不吵醒熟睡的伴侣，甘愿把车熄火停在服务区里等上两个小时；依然会为一锅排骨里放半颗苹果和一点果酒而兴致勃勃；依然会在回到小县城的夜里，因为抬头看见十几颗清晰的星星，生出一份近乎孩子般纯粹的好奇心。
        </p>
        <p>
          技术会一轮又一轮地翻新，唯有这些藏在细处的温柔与清醒，决定着你往后十年会成为一个怎样的人。
        </p>
      </div>

      {!hasNextUnlocked && (
        <div className="chapter-unfold-footer">
          <button
            type="button"
            className="btn-next-paper btn-to-starlight"
            onClick={onUnlockNext}
          >
            <span className="next-paper-hint">翻至最后一纸 · 尾声</span>
            <span className="next-paper-title">抬头看星星，走进 2027</span>
          </button>
        </div>
      )}
    </article>
  );
}
