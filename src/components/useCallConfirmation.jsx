import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaTimes } from 'react-icons/fa';

const useCallConfirmation = (phoneNumber = '+918667861286') => {
    const [showCallConfirmation, setShowCallConfirmation] = useState(false);

    const handleCallClick = () => {
        setShowCallConfirmation(true);
        
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setShowCallConfirmation(false);
        document.body.style.overflow = 'auto';
    };

    const confirmCall = () => {
        closeModal();
        window.location.href = `tel:${phoneNumber}`;
    };

    const CallConfirmationModal = () => (
        <AnimatePresence>
            {showCallConfirmation && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center p-4 z-[1000]"
                    onClick={closeModal}
                >
                    <motion.div
                        initial={{ scale: 0.95, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.95, y: 20 }}
                        transition={{ 
                            type: 'spring', 
                            damping: 20,
                            stiffness: 300
                        }}
                        className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="bg-[#1E3A8A] p-4 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/20 p-2 rounded-full">
                                    <FaPhone className="text-white text-lg" />
                                </div>
                                <h3 className="text-lg font-semibold text-white">
                                    Confirm Call
                                </h3>
                            </div>
                            <button 
                                onClick={closeModal}
                                className="text-white/80 hover:text-white transition-colors"
                            >
                                <FaTimes className="text-lg" />
                            </button>
                        </div>

                        
                        <div className="p-6">
                            <p className="text-gray-700 mb-1">
                                You are about to call:
                            </p>
                            <p className="text-xl font-bold text-gray-900 mb-6">
                                {phoneNumber}
                            </p>
                            
                            <div className="flex flex-col sm:flex-row justify-end gap-3">
                                <button
                                    onClick={closeModal}
                                    className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmCall}
                                    className="px-5 py-2.5 bg-[#B91C1C] text-white rounded-lg font-medium hover:bg-[#9A1A1A] transition-all flex items-center justify-center gap-2"
                                >
                                    <FaPhone className="text-sm" />
                                    Call Now
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return { handleCallClick, CallConfirmationModal };
};

export default useCallConfirmation;