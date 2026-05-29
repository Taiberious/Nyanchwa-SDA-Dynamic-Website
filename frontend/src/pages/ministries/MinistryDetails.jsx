import { useEffect, useState } from 'react';

import { useParams } from 'react-router-dom';

import { fetchMinistry } from '../../api/ministryApi';

function MinistryDetails() {
  const { id } = useParams();

  const [ministry, setMinistry] = useState(null);

  useEffect(() => {
    const loadMinistry = async () => {
      const { data } = await fetchMinistry(id);

      setMinistry(data);
    };

    loadMinistry();
  }, [id]);

  if (!ministry) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="p-10">
      <img
        src={ministry.image}
        alt={ministry.name}
        className="w-full h-[500px] object-cover rounded-2xl"
      />

      <h1 className="text-5xl font-bold mt-8">
        {ministry.name}
      </h1>

      <p className="mt-6 text-lg text-gray-700">
        {ministry.description}
      </p>

      <div className="mt-10">
        <h2 className="text-3xl font-bold">
          Activities
        </h2>

        <ul className="list-disc ml-6 mt-4">
          {ministry.activities?.map((activity, index) => (
            <li key={index}>{activity}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default MinistryDetails;