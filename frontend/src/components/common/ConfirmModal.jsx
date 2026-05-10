import { motion, AnimatePresence } from 'framer-motion';

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel, confirmText = "Confirm", isDestructive = false }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl max-w-md w-full overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-[#30363d] flex justify-between items-center">
            <h3 className="font-semibold text-[#c9d1d9]">{title}</h3>
            <button onClick={onCancel} className="text-[#8b949e] hover:text-[#c9d1d9]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"></path>
              </svg>
            </button>
          </div>
          
          <div className="p-4 text-[#8b949e] text-sm">
            {message}
          </div>
          
          <div className="px-4 py-3 bg-[#0d1117] border-t border-[#30363d] flex justify-end gap-2">
            <button 
              onClick={onCancel}
              className="px-4 py-1.5 text-sm font-medium rounded-md bg-[#21262d] border border-[#30363d] hover:bg-[#30363d] transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                isDestructive 
                  ? 'bg-[#da3633] text-white hover:bg-[#b62324]' 
                  : 'bg-[#238636] text-white hover:bg-[#2ea043]'
              }`}
            >
              {confirmText}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ConfirmModal;
