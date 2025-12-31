import Wrapper from "../layout/wrapper";
import SEOCom from "../components/seo";
// import HeaderTwo from "../layout/header/header-two";
import BreadcrumbOne from "../components/breadcrumb/breadcrumb-one";
// import FooterThree from "../layout/footer/footer-three";
// import NewsletterBanner from "../components/newsletter/newsletter-banner";
import ContactArea from "../components/contact/contact-area";
import HeaderOne from "../layout/header/header-one";
import FooterOne from "../layout/footer/footer-one";
// import FooterTwo from "../layout/footer/footer-two";

export default function ContactPage() {
  return (
    <Wrapper>

      {/* seo title */}
      <SEOCom title="Contact" />
      {/* seo title */}

      <div className="main-page-wrapper">
        {/* header start */}
        <HeaderOne/>
        {/* header end */}
        <main>
          {/* breadcrumb start */}
          <BreadcrumbOne
            title="Contact us for inquiries"
            subtitle="Get all our information, reach out with your questions about our AI, Web, and Cloud programs, and message us directly from here. We're here to help you on your tech journey!"
            page="Contact"
            shape="/assets/images/shape/shape_02.svg"
          />
          {/* breadcrumb end */}

          {/* contact area start */}
          <ContactArea />
          {/* contact area end */}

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
