import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';

/**
 * Cómo eliminar la cuenta, con o sin la app. Es la URL de eliminación que pide Google Play
 * (nombre de la app, pasos, qué se borra y qué se conserva).
 */
const AccountDeletion: React.FC = () => {
  const { t } = useTranslation();
  const html = (key: string) => ({ __html: t(key) });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-baura-dark py-6">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <a href="/" className="inline-flex items-center gap-3 text-white hover:text-baura-gold transition-colors">
            <ArrowLeft size={20} />
            <Logo size={32} />
            <span className="font-serif text-xl tracking-widest">BAURA</span>
          </a>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-serif text-baura-dark mb-4">{t('accountDeletion.title')}</h1>
        <p className="text-baura-text-secondary text-lg mb-12">{t('accountDeletion.intro')}</p>

        <div className="prose prose-lg max-w-none text-baura-text-secondary">
          <section className="mb-10">
            <h2 className="text-2xl font-serif text-baura-dark mb-4">{t('accountDeletion.inApp.title')}</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li dangerouslySetInnerHTML={html('accountDeletion.inApp.step1')} />
              <li dangerouslySetInnerHTML={html('accountDeletion.inApp.step2')} />
              <li dangerouslySetInnerHTML={html('accountDeletion.inApp.step3')} />
            </ol>
            <p className="mt-4" dangerouslySetInnerHTML={html('accountDeletion.inApp.export')} />
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-baura-dark mb-4">{t('accountDeletion.byEmail.title')}</h2>
            <p dangerouslySetInnerHTML={html('accountDeletion.byEmail.content')} />
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-baura-dark mb-4">{t('accountDeletion.deleted.title')}</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>{t('accountDeletion.deleted.item1')}</li>
              <li>{t('accountDeletion.deleted.item2')}</li>
              <li>{t('accountDeletion.deleted.item3')}</li>
              <li>{t('accountDeletion.deleted.item4')}</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-serif text-baura-dark mb-4">{t('accountDeletion.kept.title')}</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>{t('accountDeletion.kept.item1')}</li>
              <li>{t('accountDeletion.kept.item2')}</li>
            </ul>
            <p className="mt-4" dangerouslySetInnerHTML={html('accountDeletion.kept.more')} />
          </section>
        </div>
      </main>
    </div>
  );
};

export default AccountDeletion;
