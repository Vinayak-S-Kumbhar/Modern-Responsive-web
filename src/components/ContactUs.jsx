import toast from "react-hot-toast";
import style from "./css files/ContactUs.module.css";
import { motion } from "motion/react"

const ContactUs = () =>{
    
    const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append("access_key", import.meta.env.VITE_ACCESS_KEY);

    try{
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();
        if (data.success) {
            toast.success("Thank you for your submission!")
            event.target.reset();
        } else {
            toast.error(data.message);
        }
    }catch(error){
        toast.error(error.message)
    }
    
  };

    return <>
        <center id="Contact-Us">
            <br /> <br /><br />
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.6}}
            viewport={{once: true}}
            >
                <h1 className={style.heading}>Reach out to us</h1>
                <p className={style.para}>From strategy to execution, we craft digital solutions that move your business forword.</p>
            </motion.div>
            <motion.div 
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.8}}
            viewport={{once: true}}>
                <form className={style.form} onSubmit={(event) => onSubmit(event)}>
                    <div className={style.NameEmail}>
                        <div className={style.nameDiv}>
                            <label className={style.labal}>Your name</label>
                            <input className={style.name} type="text" name="name" placeholder="Enter your name" required/>
                        </div>
                        <div className={style.nameDiv}>
                            <label className={style.labal}>Email id</label>
                            <input className={style.name} type="text" name="email" placeholder="Enter your email" required/>
                        </div>
                    </div>
                    <div className={style.textareaDiv}>
                        <label className={style.labal}>Message</label>
                        <textarea className={style.textarea} name="message" rows={5}placeholder="Enter your message" required></textarea>
                    </div>
                    <button className={style.submitButton}>Submit {'->'}</button>
                </form>
            </motion.div>
            <br /> <br /><br /><br />
        </center>
    </>
}

export default ContactUs;