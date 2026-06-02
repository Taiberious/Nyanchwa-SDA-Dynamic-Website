function CurrentSermon() {
  return (
    <div className='bg-white rounded-2xl shadow-lg p-8'>
      <h2 className='text-4xl font-bold'>
        Current Sermon
      </h2>

      <div className='mt-6'>
        <iframe
          width='100%'
          height='500'
          src='https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'
          title='Sermon Video'
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default CurrentSermon;