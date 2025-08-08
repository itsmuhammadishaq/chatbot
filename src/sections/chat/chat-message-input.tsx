import type { IChatConversation, IChatMessage, IChatParticipant, IChatUser } from 'src/types/chat';
import { useRef, useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { today } from 'src/utils/format-time';

import { createConversation, sendMessageToUser } from 'src/actions/chat';

import { Iconify } from 'src/components/iconify';

import { initialConversation } from './utils/initial-conversation';

import { useAuthContext } from 'src/auth/hooks';

type Props = {
  disabled: boolean;
  recipients: IChatParticipant[];
  selectedConversationId: string;
  onAddRecipients: (recipients: IChatParticipant[]) => void;
 
};

export function ChatMessageInput({
  disabled,
  recipients,
  onAddRecipients,
  selectedConversationId,

}: Props) {
  const router = useRouter();
  const { user: currentUser } = useAuthContext();

 


  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');

  const handleAttach = useCallback(() => {
    if (fileRef.current) {
      fileRef.current.click();
    }
  }, []);

  const handleChangeMessage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(event.target.value);
  }, []);
  const currentUserId = currentUser?.uid;

const handleSendMessage = useCallback(
  async (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || !message.trim()) return;

   

    const messageData: IChatMessage = {
      uid: currentUserId,
      body: message,
      senderId: currentUserId,
      contentType: 'text',
      createdAt: today(),
      attachments: [],
    };

    try {
      if (selectedConversationId && currentUserId) {
        await sendMessageToUser(currentUserId, selectedConversationId, messageData);
      } else {
        const conversationData: IChatConversation = {
          ...initialConversation,
          uid: currentUserId!,
          type: 'one_to_one',
          unreadCount: 0,
          messages: [messageData],
          participants: [currentUserId],
        };

        const res = await createConversation(conversationData);
        router.push(`${paths.dashboard.chat}?id=${res.conversation.id}`);
        onAddRecipients([]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setMessage('');
    }
  },
  [message, onAddRecipients, recipients, router, selectedConversationId, ]
);


  return (
    <>
      <InputBase
        name="chat-message"
        id="chat-message-input"
        value={message}
        onKeyUp={handleSendMessage}
        onChange={handleChangeMessage}
        placeholder="Type a message"
        disabled={disabled}
        startAdornment={
          <IconButton>
            <Iconify icon="eva:smiling-face-fill" />
          </IconButton>
        }
        endAdornment={
          <Box sx={{ flexShrink: 0, display: 'flex' }}>
            <IconButton onClick={handleAttach}>
              <Iconify icon="solar:gallery-add-bold" />
            </IconButton>
            <IconButton onClick={handleAttach}>
              <Iconify icon="eva:attach-2-fill" />
            </IconButton>
            <IconButton>
              <Iconify icon="solar:microphone-bold" />
            </IconButton>
          </Box>
        }
        sx={[
          (theme) => ({
            px: 1,
            height: 56,
            flexShrink: 0,
            borderTop: `solid 1px ${theme.vars.palette.divider}`,
          }),
        ]}
      />

      <input type="file" ref={fileRef} style={{ display: 'none' }} />
    </>
  );
}
