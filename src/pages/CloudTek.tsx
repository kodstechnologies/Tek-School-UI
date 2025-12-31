import Wrapper from "../layout/wrapper";
import SEOCom from "../components/seo";
import BlockFeatureOne from "../components/block-feature/block-feature-one";
import FancyBannerOne from "../components/fancy-banner/fancy-banner-one";
import FancyBannerTwo from "../components/fancy-banner/fancy-banner-two";
import FaqSectionOne from "../components/faq/faq-section-one";
import FeedbackOne from "../components/feedback/feedback-one";
import HeroBannerTwo from "../components/hero-banner/hero-banner-two";
import HeaderOne from "../layout/header/header-one";
import FooterOne from "../layout/footer/footer-one";
import FaqSectionTwo from "../components/faq/faq-section-two";
import TextFeatureFive from "../components/text-feature/text-feature-five";
import WebKodrContent from "../components/Courses/WebKodrContent";
import FancyBannerSeven from "../components/fancy-banner/fancy-banner-seven";


export default function CloudTek() {
  return (
    <Wrapper>

      {/* seo title */}
      <SEOCom title="Cloud Tek - Cloud Computing Program" />
      {/* seo title */}

      <div className="main-page-wrapper">
        {/* header start */}
        <HeaderOne />
        {/* header end */}
        <main>
          {/* hero banner start */}
          <HeroBannerTwo programType="cloud" />
          {/* hero banner end */}

          {/* web kodr */}
          {/* text feature one start */}
          {/* <WebKodrFirst/> */}
          <FancyBannerSeven programType="cloud"/>
          <WebKodrContent programType="cloud"/>
          {/* text feature one end */}

          {/* <FaqSectionTwo/> */}

          <TextFeatureFive programType="cloud"/>

          <FaqSectionTwo programType="cloud"/>

          {/* block feature two start */}
          {/* <BlockFeatureTwo /> */}
          {/* block feature two end */}

          {/* block feature three start */}
          {/* <BlockFeatureThree /> */}
          {/* block feature three end */}

          {/* fancy banner one start */}
          <FancyBannerOne />
          {/* fancy banner one end */}

          {/* block feature one start */}
          <BlockFeatureOne />
          {/* block feature one end */}

          {/* feedback one start */}
          <FeedbackOne />
          {/* feedback one end */}

          {/* team section one start */}
          {/* <TeamSectionOne /> */}
          {/* team section one end */}


          {/* faq section start */}
          <FaqSectionOne pageType="cloud" />
          {/* faq section end */}

          <FancyBannerTwo />

          {/* blog item start */}
          {/* <HomeTwoBlogs/> */}
          {/* blog item end */}

          {/* fancy banner two start */}
          {/* <FancyBannerTwo /> */}
          {/* fancy banner two end */}
        </main>

        {/* footer start */}
        <FooterOne/>
        {/* footer end */}
      </div>
    </Wrapper>
  );
}
