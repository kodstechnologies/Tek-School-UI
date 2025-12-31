import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
// internal
import ErrMsg from '../common/err-msg';

type FormData = {
  name: string;
  email: string;
  phone:string;
  program:string;
};

const schema = yup.object().shape({
  name: yup.string().required().label("Name"),
  email: yup.string().required().email().label("Email"),
  phone: yup.string()
    .matches(/^[0-9]{10}$/, "Phone Number must be exactly 10 digits")
    .required("Phone Number is required")
    .label("Phone Number"),
  program: yup.string().required("Program selection is required"),
});

const RegisterForm = () => {
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  
  const onSubmit = handleSubmit(async (data) => {
    setIsLoading(true);
    try {
      console.log('📤 Sending registration data:', data);
      
      // API endpoint - automatically selects localhost for dev or deployed URL for production
      const isDev = import.meta.env.DEV || import.meta.env.MODE === 'development';
      const apiUrl = import.meta.env.VITE_API_URL || 
        (isDev 
          ? 'http://localhost:5000/api/register' 
          : 'https://tek-school-chi.vercel.app/api/register');
      
      console.log('Using API URL:', apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to send email');
      }

      console.log('✅ Email sent successfully!');
      console.log('Server Response:', result);
      
      setIsRegistered(true);
    } catch (error) {
      console.error('❌ Error sending email:', error);
      
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to send email. Please try again.';
      
      alert(errorMessage);
      
      // Still mark as registered even if email fails
      setIsRegistered(true);
    } finally {
      setIsLoading(false);
    }
  });

  if (isRegistered) {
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
          Registration Successful! 🎉
        </h3>
        <p style={{ 
          color: '#666',
          fontSize: '16px',
          lineHeight: '1.6'
        }}>
          Thank you for registering. We'll contact you soon!
        </p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit}>
      <div className="row">
              {/* Dropdown Field */}
      <div className="input-group-meta position-relative mb-25">
        <label>Program*</label>
        <select {...register("program")} className="form-select"
        style={{ fontSize: "1.2rem", padding: "10px", height: "50px",backgroundColor:"#F5F5F5" }}>
          <option value="devops">DevOps</option>
          <option value="cybersecurity">CyberSecurity</option>
          <option value="ai-ml">Artificial Intelligence and machine learning</option>
          <option value="ai-ds">Artificial Intelligence and data science</option>
          <option value="mern">Mern stack</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
        </select>
        <ErrMsg msg={errors.program?.message as string} />
      </div>
        <div className="col-12">
          <div className="input-group-meta position-relative mb-25">
            <label>Name*</label>
            <input type="text" {...register("name")} id='name' placeholder="Enter your name" />
            <ErrMsg msg={errors.name?.message as string} />
          </div>
        </div>
        <div className="col-12">
          <div className="input-group-meta position-relative mb-25">
            <label>Email*</label>
            <input type="email" {...register("email")} id='email' placeholder="Enter your email" />
            <ErrMsg msg={errors.email?.message as string} />
          </div>
        </div>
      <div className="col-12">
        <div className="input-group-meta position-relative mb-25">
          <label>Phone Number*</label>
          <div 
            className="d-flex flex-column" 
            style={{ gap: "10px", flexWrap: "wrap" }}
          >
            <input 
              type="tel" 
              {...register("phone")} 
              id="phone" 
              placeholder="Enter your phone number" 
            />
          </div>
          <ErrMsg msg={errors.phone?.message as string} />
        </div>
      </div>
      <div className="col-12">

    </div>
        {/* <div className="col-12">
          <div className="agreement-checkbox d-flex justify-content-between align-items-center">
            <div>
              <input type="checkbox" id="remember2" />
              <label htmlFor="remember2">By hitting the Sign up button, you agree to the <a href="#">Terms conditions</a> & <a href="#">Privacy Policy</a></label>
            </div>
          </div>
        </div> */}
        
        <div className="col-12">
          <button type='submit' className="btn-four w-100 tran3s d-block mt-20" disabled={isLoading}>
            {isLoading ? 'Sending...' : 'Register'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default RegisterForm;