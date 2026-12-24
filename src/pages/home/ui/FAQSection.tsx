import { SectionTitle } from './Components';
import { FAQList } from 'features/faq';
import { faqApi } from 'entities/faq';

export const FAQSection = async () => {
  const faqData = await faqApi.getAll();

  return (
    <section id="faq" className="flex flex-col gap-8 py-35 sm:min-h-screen sm:gap-14 sm:pt-44 sm:pb-24">
      <div className="flex flex-col gap-4 sm:gap-5 sm:px-3">
        <SectionTitle title="faq" />
        <p className="text-fg-caption text-title-1 font-semibold">자주 묻는 질문</p>
      </div>
      <FAQList data={faqData} />
    </section>
  );
};
