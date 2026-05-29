import CurrentSermon from '../components/sermons/CurrentSermon';
import PreviousSermons from '../components/sermons/PreviousSermons';

function Sermons() {
  return (
    <div className='p-10'>
      <CurrentSermon />
      <PreviousSermons />
    </div>
  );
}

export default Sermons;