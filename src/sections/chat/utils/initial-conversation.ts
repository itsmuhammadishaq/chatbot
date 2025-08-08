import type { IChatParticipant } from 'src/types/chat';

import { uuidv4 } from 'minimal-shared/utils';

import { fSub } from 'src/utils/format-time';

// ----------------------------------------------------------------------

type Props = {
  message?: string;
  me: IChatParticipant;
  recipients: IChatParticipant[];
};

export function initialConversation({ message = '', recipients, me }: Props) {
  const isGroup = recipients.length > 1;

  const messageData = {
    uid: me.uid,
    attachments: [],
    body: message,
    contentType: 'text',
    createdAt: fSub({ minutes: 1 }),
    senderId: me.uid,
  };

  const conversationData = {
    uid: isGroup ? me.uid: recipients[0]?.uid,
    messages: [messageData],
    participants: [...recipients, me],
    type: isGroup ? 'GROUP' : 'ONE_TO_ONE',
    unreadCount: 0,
  };

  return { messageData, conversationData };
}
