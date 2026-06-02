import { useState, useEffect, useRef } from "react";
import { FaMusic, FaSearch, FaBookOpen, FaPlay, FaPause } from "react-icons/fa";
import Navbar from "../components/Navbar";

const HYMNAL_DATA = [
  {
    number: 100,
    title: "Great Is Thy Faithfulness",
    key: "E-flat Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/100_Great_Is_Thy_Faithfulness.mp3",
    lyrics: `Great is Thy faithfulness, O God my Father;
There is no shadow of turning with Thee;
Thou changest not, Thy compassions, they fail not;
As Thou hast been Thou forever wilt be.

Refrain:
Great is Thy faithfulness! Great is Thy faithfulness!
Morning by morning new mercies I see;
All I have needed Thy hand hath provided;
Great is Thy faithfulness, Lord, unto me!

Summer and winter and springtime and harvest,
Sun, moon and stars in their courses above,
Join with all nature in manifold witness
To Thy great faithfulness, mercy and love.

Pardon for sin and a peace that endureth,
Thine own dear presence to cheer and to guide;
Strength for today and bright hope for tomorrow,
Blessings all mine, with ten thousand beside!`
  },
  {
    number: 108,
    title: "Amazing Grace",
    key: "G Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/108_Amazing_Grace.mp3",
    lyrics: `Amazing grace! how sweet the sound,
That saved a wretch like me!
I once was lost, but now am found,
Was blind, but now I see.

'Twas grace that taught my heart to fear,
And grace my fears relieved;
How precious did that grace appear
The hour I first believed!

Through many dangers, toils and snares,
I have already come;
'Tis grace hath brought me safe thus far,
And grace will lead me home.

When we've been there ten thousand years,
Bright shining as the sun,
We've no less days to sing God's praise
Than when we first begun.`
  },
  {
    number: 341,
    title: "To God Be the Glory",
    key: "A-flat Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/341_To_God_Be_the_Glory.mp3",
    lyrics: `To God be the glory, great things He hath done;
So loved He the world that He gave us His Son,
Who yielded His life an atonement for sin,
And opened the lifegate that all may go in.

Refrain:
Praise the Lord, praise the Lord,
Let the earth hear His voice!
Praise the Lord, praise the Lord,
Let the people rejoice!
O come to the Father, through Jesus the Son,
And give Him the glory, great things He hath done.

O perfect redemption, the purchase of blood,
To every believer the promise of God;
The vilest offender who truly believes,
That moment from Jesus a pardon receives.

Great things He hath taught us, great things He hath done,
And great our rejoicing through Jesus the Son;
But purer, and higher, and greater will be
Our wonder, our transport, when Jesus we see.`
  },
  {
    number: 330,
    title: "'Tis So Sweet to Trust in Jesus",
    key: "G Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/330_Tis_So_Sweet_to_Trust_in_Jesus.mp3",
    lyrics: `'Tis so sweet to trust in Jesus,
Just to take Him at His word;
Just to rest upon His promise;
Just to know, "Thus saith the Lord."

Refrain:
Jesus, Jesus, how I trust Him!
How I've proved Him o'er and o'er!
Jesus, Jesus, precious Jesus!
O for grace to trust Him more!

O how sweet to trust in Jesus,
Just to trust His cleansing blood;
Just in simple faith to plunge me
'Neath the healing, cleansing flood!

Yes, 'tis sweet to trust in Jesus,
Just from sin and self to cease;
Just from Jesus simply taking
Life and rest, and joy and peace.

I'm so glad I learned to trust Thee,
Precious Jesus, Savior, Friend;
And I know that Thou art with me,
Wilt be with me to the end.`
  },
  {
    number: 524,
    title: "Tis Love That Makes Us Happy",
    key: "F Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/524_Tis_Love_That_Makes_Us_Happy.mp3",
    lyrics: `Tis love that makes us happy,
Tis love that smooths the way;
It helps us mind our parents,
And cheerful to obey.

Refrain:
Love is here, love is there,
Love is beauty everywhere;
Tis love that makes us happy,
Tis love that smooths the way.

This world is full of beauty,
If we will make it so;
Then let us join in singing,
And loving as we go.`
  },
  {
    number: 109,
    title: "Marvelous Grace",
    key: "F Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/109_Marvelous_Grace.mp3",
    lyrics: `Marvelous grace of our loving Lord,
Grace that exceeds our sin and our guilt!
Yonder on Calvary's mount outpoured,
There where the blood of the Lamb was spilt.

Refrain:
Grace, grace, God's grace,
Grace that will pardon and cleanse within;
Grace, grace, God's grace,
Grace that is greater than all our sin!

Sin and despair, like the sea waves cold,
Threaten the soul with infinite loss;
Grace that is greater, yes, grace untold,
Points to the refuge, the mighty cross.

Marvelous, infinite, matchless grace,
Freely bestowed on all who believe!
You that are longing to see His face,
Will you this moment His grace receive?`
  },
  {
    number: 229,
    title: "All Hail the Power of Jesus' Name",
    key: "G Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/229_All_Hail_the_Power_of_Jesus_Name.mp3",
    lyrics: `All hail the power of Jesus' name!
Let angels prostrate fall;
Bring forth the royal diadem,
And crown Him Lord of all.

Crown Him, ye martyrs of your God,
Who from His altar call;
Extol the stem of Jesse's rod,
And crown Him Lord of all.

Ye seed of Israel's chosen race,
Ye ransomed of the fall,
Hail Him who saves you by His grace,
And crown Him Lord of all.

Let every kindred, every tribe,
On this terrestrial ball,
To Him all majesty ascribe,
And crown Him Lord of all.`
  },
  {
    number: 86,
    title: "How Great Thou Art",
    key: "B-flat Major",
    audioUrl: "https://archive.org/download/SdaHymnalInstrumentals/086_How_Great_Thou_Art.mp3",
    lyrics: `O Lord my God, when I in awesome wonder,
Consider all the worlds Thy Hands have made;
I see the stars, I hear the rolling thunder,
Thy power throughout the universe displayed.

Refrain:
Then sings my soul, My Saviour God, to Thee,
How great Thou art, How great Thou art.
Then sings my soul, My Saviour God, to Thee,
How great Thou art, How great Thou art!

When through the woods, and forest glades I wander,
And hear the birds sing sweetly in the trees.
When I look down, from lofty mountain grandeur
And hear the brook, and feel the gentle breeze.

And when I think, that God, His Son not sparing;
Sent Him to die, I scarce can take it in;
That on the Cross, my burden gladly bearing,
He bled and died to take away my sin.

When Christ shall come, with shout of acclamation,
And take me home, what joy shall fill my heart!
Then I shall bow, in humble adoration,
And there proclaim: "My God, how great Thou art!"`
  }
];

function Hymnals() {
  const [searchQuery, setSearchQuery] = useState("");
  const [tempSearch, setTempSearch] = useState("");
  const [selectedHymn, setSelectedHymn] = useState(HYMNAL_DATA[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const filteredHymns = HYMNAL_DATA.filter((h) => {
    const q = searchQuery.toLowerCase();
    return (
      h.number.toString().includes(q) ||
      h.title.toLowerCase().includes(q) ||
      h.lyrics.toLowerCase().includes(q)
    );
  });

  // Reload audio element whenever the hymn changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      setIsPlaying(false);
    }
  }, [selectedHymn]);

  const handlePlayToggle = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.error("Audio playback error:", err));
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
          
          {/* Header Block */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-wider">
              <FaBookOpen /> Seventh-day Adventist Hymnal
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
              Church <span className="text-emerald-450">Hymnals</span> Library
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl mx-auto">
              Search, lookup lyrics, and stream premium audio accompaniment recordings for standard SDA hymnals instantly.
            </p>
          </div>

          {/* Search bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchQuery(tempSearch);
            }}
            className="max-w-xl mx-auto flex gap-2"
          >
            <div className="relative flex-1 group">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
              <input
                type="text"
                placeholder="Search by Hymn number, title, or lyrics..."
                value={tempSearch}
                onChange={(e) => setTempSearch(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-900/60 border border-slate-850 focus:border-emerald-500 outline-none transition text-sm font-semibold shadow-lg text-slate-200"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-6 rounded-2xl font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Query
            </button>
          </form>

          {/* Grid Split */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* List Column */}
            <div className="lg:col-span-5 space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 px-1">
                Select Hymn ({filteredHymns.length})
              </h3>
              <div className="grid gap-3">
                {filteredHymns.map((h) => (
                  <button
                    key={h.number}
                    onClick={() => {
                      setSelectedHymn(h);
                    }}
                    className={`w-full text-left p-5 rounded-2xl border transition flex items-center justify-between gap-4 cursor-pointer ${
                      selectedHymn.number === h.number
                        ? "bg-slate-900 border-emerald-500/40 shadow-lg shadow-emerald-500/5 text-white"
                        : "bg-slate-900/40 border-slate-850 hover:border-slate-800 text-slate-350 hover:text-white"
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">
                        Hymn {h.number}
                      </span>
                      <h4 className="font-bold text-sm line-clamp-1">{h.title}</h4>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5 text-[10px] font-bold text-slate-500 font-mono">
                      <FaMusic /> {h.key}
                    </div>
                  </button>
                ))}
                {filteredHymns.length === 0 && (
                  <div className="text-center py-12 text-slate-550 font-semibold">
                    No hymns matched your query.
                  </div>
                )}
              </div>
            </div>

            {/* Reader Panel */}
            <div className="lg:col-span-7 bg-slate-900/50 border border-slate-850 rounded-3xl p-8 md:p-12 space-y-8 backdrop-blur shadow-2xl relative overflow-hidden">
              
              {/* Header detail */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-850">
                <div className="space-y-1.5">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-wider">
                    Hymn {selectedHymn.number}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-white">{selectedHymn.title}</h2>
                  <p className="text-xs text-slate-400 font-mono">Key Signature: {selectedHymn.key}</p>
                </div>

                {/* Play/Pause Button */}
                <button
                  onClick={handlePlayToggle}
                  className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition duration-200 active:scale-95 cursor-pointer border ${
                    isPlaying
                      ? "bg-emerald-500 border-emerald-555 text-slate-950 shadow-lg shadow-emerald-500/20 animate-pulse"
                      : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <FaPause /> Pause Accompaniment
                    </>
                  ) : (
                    <>
                      <FaPlay /> Play Accompaniment
                    </>
                  )}
                </button>
              </div>

              {/* Audio controller element */}
              <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full bg-emerald-500 ${isPlaying ? "animate-ping" : ""}`}></div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {isPlaying ? `Playing audio accompaniment for Hymn ${selectedHymn.number}` : "Audio accompaniment player"}
                    </span>
                  </div>
                  {isPlaying && (
                    <div className="flex gap-1">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="w-0.5 bg-emerald-450 rounded-full animate-pulse"
                          style={{
                            height: `${((i * 7) % 11) + 6}px`,
                            animationDelay: `${i * 0.1}s`,
                            animationDuration: `${0.4 + ((i * 3) % 4) * 0.1}s`
                          }}
                        ></div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* HTML5 Audio Player */}
                <audio
                  ref={audioRef}
                  src={selectedHymn.audioUrl}
                  controls
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={handleAudioEnd}
                  className="w-full custom-audio-player opacity-90 focus:outline-none"
                />
              </div>

              {/* Lyrics Block */}
              <div className="text-slate-200 text-base md:text-lg leading-relaxed whitespace-pre-wrap font-medium font-serif italic text-center py-4 bg-slate-950/20 rounded-2xl border border-slate-850/40 px-6 max-h-[450px] overflow-y-auto">
                {selectedHymn.lyrics}
              </div>

              {/* Footer reference */}
              <div className="text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest pt-4 border-t border-slate-850">
                Nyanchwa Mission Hospital Seventh-day Adventist Church
              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Hymnals;
