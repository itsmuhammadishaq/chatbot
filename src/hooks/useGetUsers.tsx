import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { collection } from 'firebase/firestore';
import { useCollection } from 'react-firebase-hooks/firestore';
import { FIRESTORE } from 'src/lib/firebase';

const useGetUsers = () => {
  const usersRef = collection(FIRESTORE, 'users');
  const [snapshot, loading, error] = useCollection(usersRef);

  const users =
    snapshot?.docs.map((doc: QueryDocumentSnapshot<DocumentData>) => {
      return {
        ...doc.data(),
      };
    }) || [];
 

  return { users, loading, error };
};

export default useGetUsers;
