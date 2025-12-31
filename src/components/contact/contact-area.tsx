import ContactForm from "../forms/contact-form";

// address block item
function AddressBlock({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="address-block-one text-center mb-40 wow fadeInUp">
      <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto">
        <img src={icon} alt="icon" className="lazy-img" />
      </div>
      <h5 className="title">{title}</h5>
      <p dangerouslySetInnerHTML={{ __html: subtitle }}></p>
    </div>
  );
}

const ContactArea = () => {
  return (
    <div className="contact-us-section pt-150 lg-pt-80 pb-80">
      <div className="container">
        <div className="position-relative">
          <div className="row">
            <div className="col-12 m-auto">
              <div className="row">
                <div className="col-md-4">
                  <AddressBlock
                    icon="/assets/images/icon/icon_90.svg"
                    title="Our Address"
                    subtitle="46, 3rd Floor, BEML Layout, Rajarajeshwari Nagar, Bengaluru,Karnataka 560098"
                  />
                </div>
                <div className="col-md-4">
                  <AddressBlock
                    icon="/assets/images/icon/icon_91.svg"
                    title="Course Enquiry"
                    subtitle='Give us call at <br/><a href="tel:8884088088" className="call text-lg fw-500">8884088088</a>
                    <br/>
                    <a href="mailto:itekschool@gmail.com" className="call text-lg fw-500">itekschool@gmail.com</a>'
                  />
                </div>
                <div className="col-md-4">
                  <AddressBlock
                    icon="/assets/images/icon/icon_91.svg"
                    title="Campus Enquiry"
                    subtitle='Give us call at <br/><a href="tel:9141059011" className="call text-lg fw-500">8080187187</a>
                    <br/>
                    <a href="mailto:campus@tech.school" className="call text-lg fw-500">campus@tech.school</a>'
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-wrapper light-bg mt-80 lg-mt-40">
            <div className="row">
              <div className="col-lg-5">
                <div className="d-flex flex-column flex-lg-column-reverse">
                  <div className="row">
                    <div className="col-md-8 col-6 me-auto ms-auto">
                      <img
                        src="/assets/images/assets/ils_07.svg"
                        alt="icon"
                        className="lazy-img me-auto ms-auto"
                      />
                    </div>
                  </div>
                  <div className="title-one text-center text-lg-start md-mt-20 mb-70 md-mb-30">
                    <h2>Have inquiries? Reach out via message</h2>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="form-style-one ps-xl-5">
                  {/* form start */}
                  <ContactForm />
                  {/* form end */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="map-banner mt-120 lg-mt-80">
      <div className="gmap_canvas h-100 w-100">
          <iframe
            className="gmap_iframe h-100 w-100"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.509883895635!2d77.5253617!3d12.9137763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f54ce5ddc33%3A0xb92a3447979be049!2sKodr%20-%20Best%20Software%20Training%20Institute%20In%20Bangalore!5e0!3m2!1sen!2sin!4v1709766103053!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}  // ✅ Fixed here
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactArea;
