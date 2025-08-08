// import { keyBy } from 'es-toolkit';

// // ----------------------------------------------------------------------

// // ----------------------------------------------------------------------

// import { collection, getDocs } from 'firebase/firestore';
// import { FIRESTORE } from 'src/lib/firebase';
// import type { IChatConversation, IChatMessage, IChatParticipant } from 'src/types/chat';

// export function useGetContacts() {
//   const [contacts, setContacts] = useState<IChatParticipant[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<unknown>(null);

//   useEffect(() => {
//     const fetchContacts = async () => {
//       try {
//         const snapshot = await getDocs(collection(FIRESTORE, 'users'));
//         const data = snapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         })) as unknown as IChatParticipant[];
//         setContacts(data);
//       } catch (err) {
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchContacts();
//   }, []);

//   return {
//     contacts,
//     contactsLoading: loading,
//     contactsError: error,
//     contactsEmpty: !loading && contacts.length === 0,
//   };
// }

// // ----------------------------------------------------------------------

// export function useGetConversations() {
//   const [conversations, setConversations] = useState<IChatConversation[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<unknown>(null);

//   useEffect(() => {
//     const ref = collection(FIRESTORE, 'users');

//     const unsubscribe = onSnapshot(
//       ref,
//       (snapshot) => {
//         const data = snapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         })) as unknown as IChatConversation[];
//         setConversations(data);
//         setLoading(false);
//       },
//       (err) => {
//         setError(err);
//         setLoading(false);
//       }
//     );

//     return () => unsubscribe();
//   }, []);

//   const byId = keyBy(conversations, (c) => c.uid);
//   const allIds = Object.keys(byId);

//   return {
//     conversations: { byId, allIds },
//     conversationsLoading: loading,
//     conversationsError: error,
//     conversationsEmpty: !loading && allIds.length === 0,
//   };
// }

// // ----------------------------------------------------------------------

// import { useEffect, useState } from 'react';

// export function useGetConversation(conversationId: string | null) {
//   const [conversation, setConversation] = useState<IChatConversation | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<unknown>(null);

//   useEffect(() => {
//     if (!conversationId) return;

//     const fetchConversation = async () => {
//       try {
//         const ref = doc(FIRESTORE, 'users', conversationId);
//         const snapshot = await getDoc(ref);
//         setConversation(
//           snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as unknown as IChatConversation) : null
//         );
//       } catch (err) {
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchConversation();
//   }, [conversationId]);

//   return {
//     conversation,
//     conversationLoading: loading,
//     conversationError: error,
//     conversationEmpty: !loading && !conversation,
//   };
// }

// // ----------------------------------------------------------------------

// export async function sendMessage(conversationId: string, messageData: IChatMessage) {
    
//   const messagesRef = collection(FIRESTORE, 'users', conversationId, 'messages');

//   await addDoc(messagesRef, {
  
//     ...messageData,
//     createdAt: serverTimestamp(),
//   });
// }




// // ----------------------------------------------------------------------

// import { addDoc, serverTimestamp, getDoc, onSnapshot } from 'firebase/firestore';

// export async function createConversation(conversationData: IChatConversation) {

//   const conversationsRef = collection(FIRESTORE, 'users');

//   const docRef = await addDoc(conversationsRef, {
//     ...conversationData,
//     createdAt: serverTimestamp(),
//   });

//   return { conversation: { ...conversationData, id: docRef.id } };
// }

// // ----------------------------------------------------------------------

// import { doc, updateDoc } from 'firebase/firestore';
// import * as firebase from 'src/lib/firebase';

// export async function clickConversation(conversationId: string) {
//   const conversationRef = doc(FIRESTORE, 'conversations', conversationId);
//   await updateDoc(conversationRef, { unreadCount: 0 });
// }
// ----------------------------------------------------------------------
import { useEffect, useState } from 'react';
import { keyBy } from 'es-toolkit';
import {
  collection,
  doc,
  getDoc,
  addDoc,
  serverTimestamp,
  updateDoc,
  onSnapshot,
} from 'firebase/firestore';

import { FIRESTORE } from 'src/lib/firebase';
import type { IChatConversat, IChatConversation,  IChatMessage, IChatParticipant } from 'src/types/chat';




// ----------------------------------------------------------------------
// GET CONVERSATIONS (real-time)
import { useCollection } from 'react-firebase-hooks/firestore';


export function useGetConversations() {
  const conversationsRef = collection(FIRESTORE, 'conversations');

  const [snapshot, loading, error] = useCollection(conversationsRef);

  const conversations: IChatConversation[] = snapshot?.docs.map((doc) => {
    const data = doc.data() as Omit<IChatConversation, 'id'>;
    return {
      id: doc.id,
      ...data,
    };
  }) ?? [];

  const byId = keyBy(conversations, (c) => c.uid); // Ensure `uid` is unique per conversation
  const allIds = Object.keys(byId);

  return {
    conversations: { byId, allIds },
    conversationsLoading: loading,
    conversationsError: error,
    conversationsEmpty: !loading && allIds.length === 0,
  };
}


// ----------------------------------------------------------------------
// GET SINGLE CONVERSATION
export function useGetConversation(conversationId: string | null) {
  const [conversation, setConversation] = useState<IChatConversation | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    if (!conversationId) return;

    const fetchConversation = async () => {
      try {
        const ref = doc(FIRESTORE, 'conversations', conversationId);
        const snapshot = await getDoc(ref);
        setConversation(
          snapshot.exists()
            ? ({ id: snapshot.id, ...snapshot.data() } as unknown as IChatConversation)
            : null
        );
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchConversation();
  }, [conversationId]);

  return {
    conversation,
    conversationLoading: loading,
    conversationError: error,
    conversationEmpty: !loading && !conversation,
  };
}

// ----------------------------------------------------------------------
// SEND A MESSAGE
import {
  query,

  where,
  getDocs,
} from 'firebase/firestore';


export async function sendMessageToUser(
  currentUserId: string,
  selectedUserId: string,
  messageData: Omit<IChatMessage, 'createdAt'>
) {
  
  const q = query(
    collection(FIRESTORE, 'conversations'),
    where('participants', 'array-contains', currentUserId)
  );

  const snapshot = await getDocs(q);

  
  let conversationDoc = snapshot.docs.find((doc) => {
    const participants = doc.data().participants;
    return (
      Array.isArray(participants) &&
      participants.includes(currentUserId) &&
      participants.includes(selectedUserId)
    );
  });

  let conversationId: string;


  if (!conversationDoc) {
    const newConversation = {
      participants: [currentUserId, selectedUserId],
      lastMessage: messageData.body,
      updatedAt: serverTimestamp(),
      isGroup: false,
    };

    const docRef = await addDoc(collection(FIRESTORE, 'conversations'), newConversation);
    conversationId = docRef.id;
  } else {
    conversationId = conversationDoc.id;
  }

  const messagesRef = collection(FIRESTORE, 'conversations', conversationId, 'messages');

  await addDoc(messagesRef, {
    ...messageData,
    createdAt: serverTimestamp(),
  });


  await updateDoc(doc(FIRESTORE, 'conversations', conversationId), {
    lastMessage: messageData.body,
    updatedAt: serverTimestamp(),
  });

  return conversationId;
}

// ----------------------------------------------------------------------
// CREATE A NEW CONVERSATION
export async function createConversation(conversationData: IChatConversation) {
  const conversationsRef = collection(FIRESTORE, 'users');

  const docRef = await addDoc(conversationsRef, {
    ...conversationData,
    updatedAt: serverTimestamp(),
  });

  return { conversation: { ...conversationData, id: docRef.id } };
}

// ----------------------------------------------------------------------
// MARK CONVERSATION AS READ (RESET UNREAD COUNT)
export async function clickConversation(conversationId: string) {
  const conversationRef = doc(FIRESTORE, 'conversations', conversationId);
  await updateDoc(conversationRef, { unreadCount: 0 });
}
