import axios from "axios";
import { useState } from "react";
import { FiUser } from "react-icons/fi";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { MdMailOutline } from "react-icons/md";
import { MdLockOutline } from "react-icons/md"; 
import { motion } from "motion/react";

export default function RegisterPage() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    async function register(){
        const response = await axios.post(import.meta.env.VITE_API_URL + "/api/users", {
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: password
        });
        console.log(response.data);
    }

    return(
        <div
            className="relative w-full min-h-screen overflow-hidden flex bg-[var(--color-accent)] bg-[url('bgImg1.png')] bg-cover bg-center font-[var(--font-sans)] text-[var(--color-text)] antialiased"
        >
            <div className="relative w-[35%] min-h-screen flex">
                <motion.div initial={{ opacity: 0, x: -60 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="absolute left-[-80px] bottom-[-80px] w-[600px] h-[600px] rounded-full bg-[var(--color-primary)] z-0">
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="absolute left-[100px] bottom-[80px] w-[700px] h-[700px] bg-[url('/bgImg2.png')] bg-cover bg-center"
                    ></motion.div>
                </motion.div>
            </div>

            <div className="relative z-10 w-[65%] min-h-screen flex justify-center items-center p-[var(--space-6)]">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    className="w-full max-w-[440px] flex flex-col justify-center items-center px-[var(--space-8)] py-[var(--space-6)] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)]"
                >
                    {/* Brand Header */}
                    <div className="flex items-center mb-[var(--space-5)] select-none">
                        <img src="/Logo.png" alt="Stella Logo" className="w-20 h-20 object-contain shrink-0 mix-blend-multiply"/>
                        <div className="flex flex-col -ml-3">
                            <span className="text-[38px] font-semibold tracking-tight leading-[0.95] text-[var(--color-primary)]">
                                Stella
                            </span>
                            <span className="mt-1.5 text-[10px] font-medium tracking-[0.36em] uppercase leading-none text-[var(--color-text-muted)] pl-[2px]">
                                FASHION STORE
                            </span>
                        </div>
                    </div>

                    {/* Welcome Headings */}
                    <h1 className="text-center text-[var(--color-text)] text-[26px] font-[var(--weight-semibold)] tracking-tight leading-[var(--leading-tight)]">
                        Create Account
                    </h1>
                    <p className="text-center mt-[var(--space-4)] mb-[var(--space-8)] text-[var(--color-text-muted)] text-[length:var(--text-sm)] font-[var(--weight-regular)] leading-[var(--leading-normal)]">
                        Create an account to start shopping
                    </p>

                    <div className="w-full flex gap-[var(--space-3)] mb-[var(--space-4)]">
                        <div className="w-[50%] h-[var(--btn-height-md)] flex items-center gap-[var(--space-3)] px-[var(--space-4)] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                            <FiUser className="text-[var(--color-text-muted)]" />
                            <input
                                readOnly
                                onFocus={(e) => e.target.removeAttribute("readOnly")}
                                type="text"
                                placeholder="First Name"
                                value={firstName}
                                onChange={(e) => {
                                    setFirstName(e.target.value);
                                }}
                                className="w-full bg-transparent outline-none text-[var(--color-text)] text-[length:var(--text-sm)] font-[var(--weight-regular)]"
                            />
                        </div>

                        <div className="w-[50%] h-[var(--btn-height-md)] flex items-center gap-[var(--space-3)] px-[var(--space-4)] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                            <FiUser className="text-[var(--color-text-muted)]" />
                            <input
                                readOnly
                                onFocus={(e) => e.target.removeAttribute("readOnly")}
                                type="text"
                                placeholder="Last Name"
                                value={lastName}
                                onChange={(e) => {
                                    setLastName(e.target.value);
                                }}
                                className="w-full bg-transparent outline-none text-[var(--color-text)] text-[length:var(--text-sm)] font-[var(--weight-regular)]"
                            />
                        </div>
                    </div>

                    {/* Email Input */}
                    <div className="w-full h-[var(--btn-height-md)] flex items-center gap-[var(--space-3)] px-[var(--space-4)] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                        <MdMailOutline className="text-[var(--color-text-muted)]" />
                        <input
                            readOnly
                            onFocus={(e) => e.target.removeAttribute("readOnly")}
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                            }}
                            className="w-full bg-transparent outline-none text-[var(--color-text)] text-[length:var(--text-sm)] font-[var(--weight-regular)]"
                            placeholder="Email address"
                        />
                    </div>

                    {/* Password Input */}
                    <div className="w-full h-[var(--btn-height-md)] flex items-center justify-between gap-[var(--space-3)] px-[var(--space-4)] mt-[var(--space-4)] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                        <div className="flex items-center gap-[var(--space-3)] w-full">
                            <MdLockOutline className="text-[var(--color-text-muted)]" />
                            <input
                                readOnly
                                onFocus={(e) => e.target.removeAttribute("readOnly")}
                                autoComplete="new-password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                }}
                                className="w-full bg-transparent outline-none text-[var(--color-text)] text-[length:var(--text-sm)] font-[var(--weight-regular)]"
                                placeholder="Password"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="inline-flex items-center justify-center bg-transparent border-none cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors p-1"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            title={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <LuEye /> : <LuEyeOff />}
                        </button>
                    </div>

                    {/* Confirm Password Input */}
                    <div className="w-full h-[var(--btn-height-md)] flex items-center justify-between gap-[var(--space-3)] px-[var(--space-4)] mt-[var(--space-4)] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                        <div className="flex items-center gap-[var(--space-3)] w-full">
                            <MdLockOutline className="text-[var(--color-text-muted)]" />
                            <input
                                readOnly
                                onFocus={(e) => e.target.removeAttribute("readOnly")}
                                autoComplete="new-password"
                                type={showPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                }}
                                className="w-full bg-transparent outline-none text-[var(--color-text)] text-[length:var(--text-sm)] font-[var(--weight-regular)]"
                                placeholder="Confirm Password"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="inline-flex items-center justify-center bg-transparent border-none cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors p-1"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            title={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <LuEye /> : <LuEyeOff />}
                        </button>
                    </div>

                    <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }} onClick={register}
                    className="w-full h-[var(--btn-height-md)] mt-[var(--space-5)] cursor-pointer border-none bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] rounded-[var(--radius-sm)] text-[length:var(--text-sm)] font-[var(--weight-semibold)]">
                    Register
                    </motion.button>

                    {/* Footer Login Link */}
                    <div className="w-full text-center mt-[var(--space-5)] pt-[var(--space-4)] border-t border-[var(--color-border)] text-[var(--color-text-muted)] text-[length:var(--text-xs)] font-[var(--weight-regular)]">
                        Already have an account?{" "}
                        <a
                            href="#Login"
                            className="no-underline text-[var(--color-text-brand)] font-[var(--weight-medium)]"
                        >
                            Login
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}