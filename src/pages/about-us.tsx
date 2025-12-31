import Wrapper from "../layout/wrapper";
import SEOCom from "../components/seo";
// import HeaderTwo from "../layout/header/header-two";
import BreadcrumbOne from "../components/breadcrumb/breadcrumb-one";
import TextFeatureOne from "../components/text-feature/text-feature-one";
import BlockFeatureOne from "../components/block-feature/block-feature-one";
// import TextFeatureThree from "../components/text-feature/text-feature-three";
import FeedbackOne from "../components/feedback/feedback-one";
// import PartnersSliderOne from "../components/partners/partners-slider-one";
// import TeamSectionThree from "../components/team/team-section-three";
// import HomeFourBlogs from "../components/blogs/home-4-blogs";
// import FancyBannerThree from "../components/fancy-banner/fancy-banner-three";
// import NewsletterBanner from "../components/newsletter/newsletter-banner";
// import FooterThree from "../layout/footer/footer-three";
import HeaderOne from "../layout/header/header-one";
import FooterOne from "../layout/footer/footer-one";
// import FooterTwo from "../layout/footer/footer-two";

export default function   AboutUsPage() {
  return (
    <Wrapper>

      {/* seo title */}
      <SEOCom title="About us" />
      {/* seo title */}
    
      <div className="main-page-wrapper">
        {/* header start */}
        <HeaderOne />
        {/* header end */}
        <main>
          {/* breadcrumb start */}
          <BreadcrumbOne
            title="We'r top rated company."
            subtitle="Tek School bridges academia and industry with AI labs, hands-on courses, and real-world tech training to empower future innovators. We make cutting-edge technology education accessible and impactful."
            page="About Us"
            bg_img="/assets/img/media/aboutUs.jpg"
            shape="/assets/images/shape/shape_02.svg"
            style_2={true}
          />
          {/* breadcrumb end */}

          {/* text feature one area start */}
          <TextFeatureOne style_2={true} />
          {/* text feature one area end */}

          {/* block feature one area start */}
          <BlockFeatureOne style_2={true} />
          {/* block feature one area end */}

          {/* text feature one area start */}
          {/* <TextFeatureThree style_2={true} /> */}
          {/* text feature one area end */}

          {/* feedback one start */}
          <FeedbackOne cls="top-border pt-80 pb-80" />
          {/* feedback one end */}

          {/* partner logo start */}
          <div className="partner-logo-one pt-80 lg-pt-40 pb-80 lg-pb-40">
            <div className="container">
              {/* <PartnersSliderOne /> */}
            </div>
          </div>
          {/* partner logo end */}

          {/* team three start */}
          {/* <TeamSectionThree /> */}
          {/* team three end */}

          {/* blogs start */}
          {/* <HomeFourBlogs cls="mt-180 lg-mt-80 mb-180 lg-mb-80" /> */}
          {/* blogs end */}

          {/* fancy banner three start */}
          {/* <FancyBannerThree /> */}
          {/* fancy banner three end */}

          {/* news letter start */}
          {/* <NewsletterBanner /> */}
          {/* news letter end */}
        </main>

        {/* footer start */}
        {/* <FooterThree style_2={true} /> */}
        <FooterOne/>
        {/* footer end */}
      </div>
    </Wrapper>
  );
}
