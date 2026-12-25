import { SectionSubtitle, SectionTitle } from './Components';
import { FAQList } from 'features/faq';
import { faqApi } from 'entities/faq';

export const FAQSection = async () => {
  const faqData = await faqApi.getAll();

  return (
    <section id="faq" className="flex flex-col gap-6 py-20 sm:min-h-screen sm:gap-14 sm:pt-44 sm:pb-24">
      <div className="flex flex-col gap-5 sm:px-3">
        <SectionTitle title="faq" />
        <SectionSubtitle>자주 묻는 질문</SectionSubtitle>
      </div>
      <FAQList data={faqData} />
    </section>
  );
};
