import React from "react";
import "../contact/contact.css";
import assetImg from "../assets/assest";
import { useScrollAnimate } from "../ScrollAnimation";

const Contact = () => {
   const [aboutRef, animate] = useScrollAnimate();
  return (
    <div ref={aboutRef} className={`contact-maincontainer ${animate ? "animate" : ""}`}>
      
      <div className="contact-subcontainer">
        <h1>Contact Me......</h1>
      <div className="contact-seperate">
          <div className="conatct-pic">
          <img src={assetImg.contactpic} width={300} alt="" />
        </div>
        <div className="contact-form">
          <form className="form">
            <div className="flex">
              <label>
                <input required placeholder="" type="text" className="input" />
                <span>first name</span>
              </label>

              <label>
                <input required placeholder="" type="text" className="input" />
                <span>last name</span>
              </label>
            </div>

            <label>
              <input required type="tel" placeholder="" className="input" />
              <span>contact number</span>
            </label>

            <label>
              <textarea
                required
                rows="3"
                placeholder=""
                className="input01"
              ></textarea>
              <span>message</span>
            </label>

            <button className="contact-submit" type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Contact;
