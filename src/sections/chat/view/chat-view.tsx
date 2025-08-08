'use client';

import type { IChatParticipant, IMessage } from 'src/types/chat';

import { useState, useCallback } from 'react';

import Typography from '@mui/material/Typography';

import { CONFIG } from 'src/global-config';
import { DashboardContent } from 'src/layouts/dashboard';

import { EmptyContent } from 'src/components/empty-content';

import { ChatLayout } from '../layout';
import { ChatRoom } from '../chat-room';
import { ChatMessageList } from '../chat-message-list';
import { ChatMessageInput } from '../chat-message-input';
import { ChatHeaderDetail } from '../chat-header-detail';
import { ChatHeaderCompose } from '../chat-header-compose';
import { useCollapseNav } from '../hooks/use-collapse-nav';
import { ChatNav } from '../chat-nav';
import useGetUsers from 'src/hooks/useGetUsers';
import { useChatId } from 'src/hooks/useChatId';

import { useGetConversationWithMessages } from 'src/hooks/usegetmessage';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

export function ChatView() {
  const chatid = useChatId();

  const { users } = useGetUsers();
  const { user } = useAuthContext();

  const {
    messages: conversation,
    loading: conversationLoading,
    error: conversationError,
  } = useGetConversationWithMessages(user?.uid, chatid ?? '');

  const [recipients, setRecipients] = useState<IChatParticipant[]>([]);
  const handleAddRecipients = useCallback((selected: IChatParticipant[]) => {
    setRecipients(selected);
  }, []);

  const filteredParticipants: IChatParticipant[] = (users as IChatParticipant[]).filter(
    (participant) => participant.uid === chatid
  );

  const roomNav = useCollapseNav();
  const conversationsNav = useCollapseNav();



  return (
    <DashboardContent
      maxWidth={false}
      sx={{ display: 'flex', flex: '1 1 auto', flexDirection: 'column' }}
    >
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
        Chat
      </Typography>

      <ChatLayout
        slots={{
          header: chatid ? (
            <ChatHeaderDetail
              collapseNav={roomNav}
              participants={filteredParticipants}
              loading={conversationLoading}
            />
          ) : (
            <ChatHeaderCompose contacts={users} />
          ),

          nav: (
            <ChatNav
              contacts={users}
              selectedConversationId={chatid ?? ''}
              collapseNav={conversationsNav}
            />
          ),

          main: (
            <>
              {chatid ? (
                conversationError ? (
                  <EmptyContent
                    title={conversationError.message}
                    imgUrl={`${CONFIG.assetsDir}/assets/icons/empty/ic-chat-empty.svg`}
                  />
                ) : (
                  <ChatMessageList
                    messages={conversation ?? []}
                    participants={filteredParticipants}
                    loading={conversationLoading}
                    user={user}
                  />
                )
              ) : (
                <EmptyContent
                  title="Good morning!"
                  description="Write something awesome..."
                  imgUrl={`${CONFIG.assetsDir}/assets/icons/empty/ic-chat-active.svg`}
                />
              )}

              <ChatMessageInput
                recipients={recipients}
                onAddRecipients={handleAddRecipients}
                selectedConversationId={chatid ?? ''}
                disabled={!recipients.length && !chatid}
              />
            </>
          ),
          details: conversation && chatid && (
            <ChatRoom
              collapseNav={roomNav}
              participants={filteredParticipants}
              loading={conversationLoading}
              messages={conversation ?? []}
            />
          ),
        }}
      />
    </DashboardContent>
  );
}
