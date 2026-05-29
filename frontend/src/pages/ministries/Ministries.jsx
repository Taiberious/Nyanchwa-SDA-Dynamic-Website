import { useEffect, useState } from 'react';

import { fetchMinistries } from '../../api/ministryApi';
import MinistryCard from '../../components/ministries/MinistryCard';

function Ministries() {
  const [ministries, setMinistries] = useState([]);

  useEffect(() => {
    const loadMinistries = async () => {
      const { data } = await fetchMinistries();
      setMinistries(data);
    };

    loadMinistries();
  }, []);

  return (
    <div className='p-10 grid md:grid-cols-3 gap-6'>
      {ministries.map((ministry) => (
        <MinistryCard
          key={ministry._id}
          ministry={ministry}
        />
      ))}
    </div>
  );
}

export default Ministries;