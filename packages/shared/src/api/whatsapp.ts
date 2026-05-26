import axios from 'axios';

/**
 * Sends a WhatsApp message using the Fonnte API.
 * This should be executed on the server side (BFF) to protect the FONNTE_TOKEN.
 * 
 * @param target Phone number (e.g. "6281234567890")
 * @param message Message content to send
 */
export async function sendWhatsAppMessage(target: string, message: string): Promise<{ success: boolean; data?: any; error?: string }> {
  const token = process.env.FONNTE_TOKEN;
  
  if (!token) {
    console.warn("FONNTE_TOKEN is not defined in environment variables.");
    return { success: false, error: "Fonnte token not configured." };
  }

  try {
    const response = await axios.post(
      'https://api.fonnte.com/send',
      {
        target,
        message,
      },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    if (response.data && response.data.status === true) {
      return { success: true, data: response.data };
    }
    
    return { 
      success: false, 
      error: response.data?.reason || "Failed to send message via Fonnte." 
    };
  } catch (error: any) {
    return { 
      success: false, 
      error: error.response?.data?.detail || error.message || "Network error occurred." 
    };
  }
}
