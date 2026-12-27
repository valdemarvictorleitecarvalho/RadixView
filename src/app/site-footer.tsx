import { owner } from '@/config/site';
import type { Messages } from '@/config/text';
import { Icon } from '@/shared/ui/icon';

/** Who made it, and for which course. */
export function SiteFooter({ text }: Readonly<{ text: Messages['footer'] }>) {
  return (
    <footer className="foot">
      <p>{text.madeBy}</p>
      <div className="tools">
        <a className="soft" href={owner.portfolio}>
          <Icon name="external" />
          {text.portfolio}
        </a>
        <a className="soft" href={owner.github}>
          <Icon name="github" />
          GitHub
        </a>
        <a className="soft" href={owner.linkedin}>
          <Icon name="linkedin" />
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
