import { useEffect, useState } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  DocumentData,
  QuerySnapshot,
  orderBy,
} from 'firebase/firestore';
import { FIRESTORE } from 'src/lib/firebase';

interface UseConversationResult {
  conversation: DocumentData | null;
  conversationId: string | null;
  messages: DocumentData[];
  loading: boolean;
  error: Error | null;
}

export function useGetConversationWithMessages(
  currentUserId: string,
  selectedUserId: string
): UseConversationResult {
  const [conversation, setConversation] = useState<DocumentData | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<DocumentData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!currentUserId || !selectedUserId) return;

    setLoading(true);

    const q = query(
      collection(FIRESTORE, 'conversations'),
      where('participants', 'array-contains', currentUserId)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const doc = snapshot.docs.find((doc) => {
          const participants = doc.data().participants;
          return (
            Array.isArray(participants) &&
            participants.includes(currentUserId) &&
            participants.includes(selectedUserId)
          );
        });

        if (doc) {
          const convoData = doc.data();
          const convoId = doc.id;
          setConversation(convoData);
          setConversationId(convoId);

          // Fetch messages from subcollection
          const messagesQuery = query(
            collection(FIRESTORE, 'conversations', convoId, 'messages'),
            orderBy('createdAt') // sort chronologically
          );

          const unsubscribeMessages = onSnapshot(
            messagesQuery,
            (messageSnapshot) => {
              const msgs = messageSnapshot.docs.map((msgDoc) => msgDoc.data());
              setMessages(msgs);
              setLoading(false);
            },
            (msgError) => {
              setError(msgError);
              setLoading(false);
            }
          );

          // Clean up messages listener
          return () => unsubscribeMessages();
        } else {
          setConversation(null);
          setConversationId(null);
          setMessages([]);
          setLoading(false);
        }
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [currentUserId, selectedUserId]);

  return { conversation, conversationId, messages, loading, error };
}
