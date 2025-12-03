import { PropsWithChildren } from 'react';
import Header from '../Header';
import './Layout.css';

type LayoutProps = PropsWithChildren<{
  pageTitle?: string;
}>;

export default function Layout({ children, pageTitle }: LayoutProps) {
  return (
    <div className="layout">
      <Header pageTitle={pageTitle} />
      <main className="layout__content">{children}</main>
    </div>
  );
}
