import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import ErrorMsg from '../common/err-msg';

type FormData = {
  name: string;
  email: string;
  message: string;
};

const schema = yup.object().shape({
  name: yup.string().required().label("Name"),
  email: yup.string().required().email().label("Email"),
  message: yup.string().required().min(10).label("Message"),
});

const ContactForm = () => {
  const [isMessageSent, setIsMessageSent] = useState(false);
  const {register,handleSubmit,formState: { errors }} = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const onSubmit = handleSubmit((data) => {
    console.log(data);
    setIsMessageSent(true);
  });
  if (isMessageSent) {
    return (
      <div className="text-center py-5" style={{ padding: '40px 20px' }}>
        <div className="mb-4">
          <div 
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
            }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>
        <h3 style={{ 
          color: '#333',
          marginBottom: '10px',
          fontSize: '28px',
          fontWeight: 'bold'
        }}>
          Message Sent Successfully! 🎉
        </h3>
        <p style={{ 
          color: '#666',
          fontSize: '16px',
          lineHeight: '1.6'
        }}>
          Thank you for your message. We'll get back to you soon!
        </p>
      </div>
    );
  }

  return (
    <form id="contact-form" onSubmit={onSubmit}>
      <div className="messages"></div>
      <div className="row controls">
        <div className="col-12">
          <div className="input-group-meta form-group mb-30">
            <label htmlFor="">Name*</label>
            <input
              type="text"
              placeholder="Your Name*"
              {...register("name")} id='name'
              name='name'
            />
            <div className="help-block with-errors">
             <ErrorMsg msg={errors.name?.message as string} />
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="input-group-meta form-group mb-40">
            <label htmlFor="">Email*</label>
            <input
              type="email"
              placeholder="Email Address*"
              {...register("email")} id='email'
              name="email"
            />
            <div className="help-block with-errors">
             <ErrorMsg msg={errors.email?.message as string} />
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="input-group-meta form-group mb-35">
            <textarea
              placeholder="Your message*"
              {...register("message")} id='message'
              name="message"
            ></textarea>
            <div className="help-block with-errors">
             <ErrorMsg msg={errors.message?.message as string} />
            </div>
          </div>
        </div>
        <div className="col-12">
          <button type='submit' className="btn-four tran3s w-100 d-block">
            Send Message
          </button>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
