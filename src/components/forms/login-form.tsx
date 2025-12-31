import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
// internal
import ErrorMsg from '../common/err-msg';

type FormData = {
  phone: string;
  otp: string;
};

const schema = yup.object().shape({
  phone: yup.string()
    .matches(/^[0-9]{10}$/, "Phone Number must be exactly 10 digits")
    .required("Phone Number is required")
    .label("Phone Number"),
  otp: yup.string()
    .matches(/^[0-9]{6}$/, "OTP must be exactly 6 digits")
    .required("OTP is required")
    .label("OTP"),
});

const LoginForm = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Function to simulate sending OTP
  const handleSendOTP = async () => {
    setLoading(true);

    // Simulate API call to send OTP
    setTimeout(() => {
      setOtpSent(true);
      setLoading(false);
      setCountdown(30); // 30 seconds cooldown

      // Start countdown timer
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            setOtpSent(false);
          }
          return prev - 1;
        });
      }, 1000);
    }, 2000);
  };

  const onSubmit = handleSubmit((data) => {
    alert(JSON.stringify(data));
    reset();
    setOtpSent(false);
  });

  return (
    <form onSubmit={onSubmit}>
      <div className="row">
        {/* Phone Number Field */}
      <div className="d-flex flex-column align-items-start mb-4" style={{ gap: "10px" }}>
        <input 
          type="tel" 
          {...register("phone")} 
          id="phone" 
          placeholder="Enter 10-digit phone number" 
          disabled={otpSent} 
          style={{ width: "100%", minWidth: "200px", height: "45px" }} // Full width for better alignment
        />
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSendOTP}
          disabled={loading || otpSent}
          style={{ width: "50%", minWidth: "120px", height: "45px", lineHeight: "normal" }}
        >
          {loading ? "Sending..." : otpSent ? `Resend OTP (${countdown}s)` : "Recieve OTP"}
        </button>
      </div>



        {/* OTP Field */}
        <div className="col-12">
          <div className="input-group-meta position-relative mb-20">
            <label>OTP*</label>
            <input type="text" {...register("otp")} id="otp" placeholder="Enter 6-digit OTP" maxLength={6} disabled={!otpSent} />
            <ErrorMsg msg={errors.otp?.message as string} />
          </div>
        </div>

        {/* Remember Me & Forgot OTP */}
        <div className="col-12">
          <div className="agreement-checkbox d-flex justify-content-between align-items-center">
            <div>
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Keep me logged in</label>
            </div>
            <a href="#">Resend OTP?</a>
          </div>
        </div>

        {/* Submit Button */}
        <div className="col-12">
          <button type='submit' className="btn-four w-100 tran3s d-block mt-20" disabled={!otpSent}>Login</button>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;
