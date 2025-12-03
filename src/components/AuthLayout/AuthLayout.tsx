import { PropsWithChildren } from 'react';
import './AuthLayout.css';

type Props = PropsWithChildren<{
  heroImageUrl?: string;
}>;

export default function AuthLayout({ heroImageUrl, children }: Props) {
  const style = heroImageUrl
    ? ({ '--auth-hero': `url(${heroImageUrl})` } as React.CSSProperties)
    : {};

  return (
    <div className="auth-layout" style={style}>
      <div className="auth-hero" />
      <div className="auth-panel">
        <div className="auth-panel-inner">{children}</div>
      </div>
    </div>
  );
}
