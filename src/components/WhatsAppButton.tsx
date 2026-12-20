import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { trackWhatsAppClick } from "@/lib/analytics";

const WhatsAppButton = () => {
  const handleClick = () => {
    trackWhatsAppClick('floating_button');
    window.open("https://api.whatsapp.com/send?phone=254704617912", "_blank");
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          onClick={handleClick}
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20BA5C] transition-colors"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" fill="white" />
        </motion.button>
      </TooltipTrigger>
      <TooltipContent side="left" className="bg-foreground text-background font-medium">
        Chat with us!
      </TooltipContent>
    </Tooltip>
  );
};

export default WhatsAppButton;