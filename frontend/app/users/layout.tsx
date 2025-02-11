'use client'

export default function UsersLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <section>
        <div>
          {children}
        </div>
      </section>
    );
  }
  