"use client";

import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Volume2,
  VolumeX,
  Maximize,
  BookOpen,
  Download,
  Share2,
  Star,
  Film,
  TrendingUp,
  Target,
  PlayCircle,
  Eye,
  Loader2
} from 'lucide-react';
import { moviesApi } from '@/lib/api';

interface MovieClip {
  id: number;
  title: string;
  scene: string;
  duration: string;
  difficulty: string;
  category: string;
  thumbnail: string;
  description: string;
  level: string;
  likes: number;
  views: number;
}

interface Subtitle {
  id: number;
  start: number;
  end: number;
  english: string;
  uzbek: string;
  phrases: string[];
}

interface Vocabulary {
  word: string;
  pronunciation: string;
  translation: string;
  example: string;
  category: string;
}

const FilmShadowing = () => {
  const [selectedMovie, setSelectedMovie] = useState<MovieClip | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(180); // 3 minutes sample
  const [volume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSubtitles] = useState(true);
  const [subtitleLanguage, setSubtitleLanguage] = useState('both'); // 'english', 'uzbek', 'both', 'none'
  const [repeatMode, setRepeatMode] = useState(false);
  const [activeTab, setActiveTab] = useState('clips'); // 'clips', 'transcript', 'vocabulary'
  const [savedPhrases, setSavedPhrases] = useState<string[]>([]);
  
  // Backend data
  const [movieClips, setMovieClips] = useState<MovieClip[]>([]);
  const [subtitles, setSubtitles] = useState<Subtitle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  // Fetch movies list on mount
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        const data = await moviesApi.getMovies() as MovieClip[];
        setMovieClips(data);
      } catch (error) {
        console.error('Failed to fetch movies:', error);
        // Fallback to empty array on error
        setMovieClips([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // Fetch movie detail when selected
  useEffect(() => {
    if (selectedMovie) {
      const fetchMovieDetail = async () => {
        try {
          setIsLoadingDetail(true);
          const data = await moviesApi.getMovie(selectedMovie.id) as { movie: MovieClip; subtitles: Subtitle[] };
          setSubtitles(data.subtitles || []);
          
          // Track view
          await moviesApi.viewMovie(selectedMovie.id);
          
          // Update movie data with latest likes/views
          const updatedMovies = await moviesApi.getMovies() as MovieClip[];
          setMovieClips(updatedMovies);
          const updated = updatedMovies.find((m: MovieClip) => m.id === selectedMovie.id);
          if (updated) {
            setSelectedMovie(updated);
          }
          
          // Calculate duration from subtitles if available
          if (data.subtitles && data.subtitles.length > 0) {
            const lastSubtitle = data.subtitles[data.subtitles.length - 1];
            setDuration(lastSubtitle.end);
          }
        } catch (error) {
          console.error('Failed to fetch movie detail:', error);
        } finally {
          setIsLoadingDetail(false);
        }
      };
      fetchMovieDetail();
    }
  }, [selectedMovie?.id]);

  // Static fallback data (for development/testing)
  const fallbackMovieClips = [
    {
      id: 1,
      title: "The Pursuit of Happyness",
      scene: "Job Interview Scene",
      duration: "2:45",
      difficulty: "Intermediate",
      category: "Drama",
      thumbnail: "🎬",
      description: "Chris Gardner's inspiring job interview",
      level: "B1-B2",
      likes: 1240,
      views: 15600
    },
    {
      id: 2,
      title: "The Social Network",
      scene: "Facebook Launch Scene",
      duration: "3:20",
      difficulty: "Advanced",
      category: "Drama",
      thumbnail: "💻",
      description: "Fast-paced tech startup conversation",
      level: "B2-C1",
      likes: 980,
      views: 12300
    },
    {
      id: 3,
      title: "Forrest Gump",
      scene: "Life is like a box of chocolates",
      duration: "1:30",
      difficulty: "Beginner",
      category: "Drama",
      thumbnail: "🍫",
      description: "Iconic philosophical moment",
      level: "A2-B1",
      likes: 2100,
      views: 28900
    },
    {
      id: 4,
      title: "The Devil Wears Prada",
      scene: "Office Meeting Scene",
      duration: "2:15",
      difficulty: "Intermediate",
      category: "Comedy",
      thumbnail: "👗",
      description: "Professional workplace conversation",
      level: "B1-B2",
      likes: 1560,
      views: 19200
    }
  ];

  // Fallback subtitles (for development/testing)
  const fallbackSubtitles = [
    {
      id: 1,
      start: 0,
      end: 3,
      english: "I've been thinking about this opportunity.",
      uzbek: "Men bu imkoniyat haqida o'ylab ko'rdim.",
      phrases: ["thinking about", "opportunity"]
    },
    {
      id: 2,
      start: 3,
      end: 6,
      english: "This is exactly what I've been preparing for.",
      uzbek: "Bu men tayorlanib kelayotgan narsa.",
      phrases: ["preparing for"]
    },
    {
      id: 3,
      start: 6,
      end: 10,
      english: "I believe I can bring real value to your team.",
      uzbek: "Men jamoangizga haqiqiy qiymat qo'sha olaman deb ishonaman.",
      phrases: ["bring value", "your team"]
    },
    {
      id: 4,
      start: 10,
      end: 14,
      english: "My experience has taught me to think creatively.",
      uzbek: "Mening tajribam menga ijodiy fikrlashni o'rgatdi.",
      phrases: ["has taught me", "think creatively"]
    },
    {
      id: 5,
      start: 14,
      end: 18,
      english: "I'm ready to take on this challenge.",
      uzbek: "Men bu qiyinchilikni qabul qilishga tayyorman.",
      phrases: ["ready to", "take on", "challenge"]
    }
  ];

  // Vocabulary from the clip
  const vocabularyList = [
    {
      word: "Opportunity",
      pronunciation: "/ˌɒpəˈtjuːnɪti/",
      translation: "Imkoniyat, fursat",
      example: "This is a great opportunity for growth.",
      category: "Business"
    },
    {
      word: "Preparing",
      pronunciation: "/prɪˈpeərɪŋ/",
      translation: "Tayyorlanish",
      example: "I've been preparing for this moment.",
      category: "Action"
    },
    {
      word: "Value",
      pronunciation: "/ˈvæljuː/",
      translation: "Qiymat, ahamiyat",
      example: "What value can you bring to the company?",
      category: "Business"
    },
    {
      word: "Creatively",
      pronunciation: "/kriˈeɪtɪvli/",
      translation: "Ijodiy tarzda",
      example: "We need to think creatively about this problem.",
      category: "Skill"
    }
  ];

  const currentSubtitle = (subtitles.length > 0 ? subtitles : fallbackSubtitles).find(
    sub => currentTime >= sub.start && currentTime < sub.end
  );

  const handleMovieSelect = async (movie: MovieClip) => {
    setSelectedMovie(movie);
    setCurrentTime(0);
    setIsPlaying(false);
    setActiveTab('clips');
  };

  const handleLike = async (movieId: number) => {
    try {
      await moviesApi.likeMovie(movieId);
      // Refresh movies list
      const updatedMovies = await moviesApi.getMovies() as MovieClip[];
      setMovieClips(updatedMovies);
      if (selectedMovie && selectedMovie.id === movieId) {
        const updated = updatedMovies.find((m: MovieClip) => m.id === movieId);
        if (updated) {
          setSelectedMovie(updated);
        }
      }
    } catch (error) {
      console.error('Failed to like movie:', error);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isPlaying && selectedMovie) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            if (repeatMode) {
              return 0;
            } else {
              setIsPlaying(false);
              return duration;
            }
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, duration, repeatMode, selectedMovie]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const skipBackward = () => {
    setCurrentTime(Math.max(0, currentTime - 5));
  };

  const skipForward = () => {
    setCurrentTime(Math.min(duration, currentTime + 5));
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleSavePhrase = (phrase: string): void => {
    setSavedPhrases(prev =>
      prev.includes(phrase)
        ? prev.filter(p => p !== phrase)
        : [...prev, phrase]
    );
  };

  if (!selectedMovie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        {/* Header */}
        <div className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                  <Film className="w-8 h-8 text-purple-600" />
                  Learn English from Movies
                </h1>
                <p className="text-gray-600 mt-1">Practice with real movie scenes and improve naturally</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">Clips Watched</p>
                  <p className="text-2xl font-bold text-purple-600">24</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={<PlayCircle className="w-5 h-5" />}
              label="Total Watch Time"
              value="12h 30m"
              color="from-blue-500 to-indigo-500"
            />
            <StatCard
              icon={<BookOpen className="w-5 h-5" />}
              label="Phrases Learned"
              value="156"
              color="from-purple-500 to-pink-500"
            />
            <StatCard
              icon={<Target className="w-5 h-5" />}
              label="Accuracy"
              value="89%"
              color="from-green-500 to-emerald-500"
            />
            <StatCard
              icon={<TrendingUp className="w-5 h-5" />}
              label="Improvement"
              value="+18%"
              color="from-orange-500 to-red-500"
            />
          </div>

          {/* Movie Clips Grid */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Movie Clips</h2>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
                <span className="ml-3 text-gray-600">Loading movies...</span>
              </div>
            ) : movieClips.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p>No movies available. Please check your backend connection.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movieClips.map((clip) => (
                  <div
                    key={clip.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all group cursor-pointer"
                    onClick={() => handleMovieSelect(clip)}
                  >
                  {/* Thumbnail */}
                  <div className="relative h-48 bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center">
                    <div className="text-6xl">{clip.thumbnail}</div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all">
                        <Play className="w-8 h-8 text-purple-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 px-3 py-1 bg-black bg-opacity-70 text-white rounded-full text-xs font-semibold">
                      {clip.duration}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs font-bold">
                        {clip.level}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                        {clip.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
                      {clip.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{clip.scene}</p>
                    <p className="text-xs text-gray-500 mb-4">{clip.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {(clip.views / 1000).toFixed(1)}k
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          {clip.likes}
                        </span>
                      </div>
                      <button 
                        className="text-purple-600 hover:text-purple-700 font-semibold text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMovieSelect(clip);
                        }}
                      >
                        Watch Now →
                      </button>
                    </div>
                  </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Video Player View
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Video Player */}
        <div className="relative bg-black">
          {/* Video Area */}
          <div className="relative aspect-video bg-gradient-to-br from-purple-900 to-indigo-900 flex items-center justify-center">
            {/* Placeholder video */}
            <div className="absolute inset-0 flex items-center justify-center text-white text-6xl">
              {selectedMovie.thumbnail}
            </div>

            {/* Subtitles Overlay */}
            {showSubtitles && currentSubtitle && (
              <div className="absolute bottom-20 left-0 right-0 text-center px-8">
                {(subtitleLanguage === 'english' || subtitleLanguage === 'both') && (
                  <div className="bg-black bg-opacity-80 rounded-lg p-4 mb-2 inline-block max-w-4xl">
                    <p className="text-white text-2xl font-semibold">
                      {currentSubtitle.english}
                    </p>
                  </div>
                )}
                {(subtitleLanguage === 'uzbek' || subtitleLanguage === 'both') && (
                  <div className="bg-purple-900 bg-opacity-80 rounded-lg p-3 inline-block max-w-4xl">
                    <p className="text-white text-lg">
                      {currentSubtitle.uzbek}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Play/Pause Overlay */}
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-30 transition-all group"
            >
              <div className="w-24 h-24 bg-white bg-opacity-0 group-hover:bg-opacity-20 rounded-full flex items-center justify-center transition-all">
                {!isPlaying && <Play className="w-12 h-12 text-white ml-2" />}
              </div>
            </button>

            {/* Back Button */}
            <button
              onClick={() => {
                setSelectedMovie(null);
                setIsPlaying(false);
                setCurrentTime(0);
              }}
              className="absolute top-4 left-4 px-4 py-2 bg-black bg-opacity-70 text-white rounded-lg hover:bg-opacity-90 transition-all"
            >
              ← Back to Clips
            </button>

            {/* Settings */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-2 bg-black bg-opacity-70 text-white rounded-lg hover:bg-opacity-90 transition-all">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 bg-black bg-opacity-70 text-white rounded-lg hover:bg-opacity-90 transition-all">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-gradient-to-t from-black to-transparent p-6">
            {/* Progress Bar */}
            <div className="mb-4">
              <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #184623ff 0%, #2b9570ff ${(currentTime / duration) * 100}%, #374151 ${(currentTime / duration) * 100}%, #374151 100%)`
                }}
              />
              <div className="flex justify-between text-white text-sm mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={skipBackward}
                  className="text-white hover:text-purple-400 transition-colors"
                >
                  <SkipBack className="w-6 h-6" />
                </button>
                <button
                  onClick={togglePlay}
                  className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-all"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-white" />
                  ) : (
                    <Play className="w-6 h-6 text-white ml-1" />
                  )}
                </button>
                <button
                  onClick={skipForward}
                  className="text-white hover:text-purple-400 transition-colors"
                >
                  <SkipForward className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setRepeatMode(!repeatMode)}
                  className={`transition-colors ${
                    repeatMode ? 'text-purple-400' : 'text-white hover:text-purple-400'
                  }`}
                >
                  <Repeat className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                {/* Speed Control */}
                <select
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                  className="px-3 py-1 bg-gray-800 text-white rounded-lg text-sm border border-gray-700"
                >
                  <option value="0.5">0.5x</option>
                  <option value="0.75">0.75x</option>
                  <option value="1">1x</option>
                  <option value="1.25">1.25x</option>
                  <option value="1.5">1.5x</option>
                </select>

                {/* Subtitle Language */}
                <select
                  value={subtitleLanguage}
                  onChange={(e) => setSubtitleLanguage(e.target.value)}
                  className="px-3 py-1 bg-gray-800 text-white rounded-lg text-sm border border-gray-700"
                >
                  <option value="both">Both Languages</option>
                  <option value="english">English Only</option>
                  <option value="uzbek">Uzbek Only</option>
                  <option value="none">No Subtitles</option>
                </select>

                {/* Volume */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-white hover:text-purple-400 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                </button>

                <button className="text-white hover:text-purple-400 transition-colors">
                  <Maximize className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="bg-gray-900 text-white">
          <div className="flex border-b border-gray-800">
            <TabButton
              active={activeTab === 'clips'}
              onClick={() => setActiveTab('clips')}
              label="Related Clips"
            />
            <TabButton
              active={activeTab === 'transcript'}
              onClick={() => setActiveTab('transcript')}
              label="Full Transcript"
            />
            <TabButton
              active={activeTab === 'vocabulary'}
              onClick={() => setActiveTab('vocabulary')}
              label="Vocabulary"
            />
          </div>

          <div className="p-6">
            {/* Transcript Tab */}
            {activeTab === 'transcript' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Interactive Transcript</h3>
                  <button className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition-all flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>

                {isLoadingDetail ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                    <span className="ml-3 text-gray-400">Loading transcript...</span>
                  </div>
                ) : (
                  <>
                    {(subtitles.length > 0 ? subtitles : fallbackSubtitles).map((subtitle) => (
                  <div
                    key={subtitle.id}
                    onClick={() => setCurrentTime(subtitle.start)}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      currentTime >= subtitle.start && currentTime < subtitle.end
                        ? 'bg-purple-600 border-2 border-purple-400'
                        : 'bg-gray-800 hover:bg-gray-700 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm text-gray-400">{formatTime(subtitle.start)}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if ('speechSynthesis' in window) {
                            const utterance = new SpeechSynthesisUtterance(subtitle.english);
                            utterance.lang = 'en-US';
                            utterance.rate = 0.8;
                            window.speechSynthesis.speak(utterance);
                          }
                        }}
                        className="text-purple-400 hover:text-purple-300"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-lg mb-2">{subtitle.english}</p>
                    <p className="text-sm text-gray-400">{subtitle.uzbek}</p>
                    
                    {subtitle.phrases.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {subtitle.phrases.map((phrase, idx) => (
                          <button
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSavePhrase(phrase);
                            }}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                              savedPhrases.includes(phrase)
                                ? 'bg-yellow-500 text-black'
                                : 'bg-purple-800 text-purple-200 hover:bg-purple-700'
                            }`}
                          >
                            {savedPhrases.includes(phrase) ? '⭐ ' : ''}
                            {phrase}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                    ))}
                  </>
                )}
              </div>
            )}

            {/* Vocabulary Tab */}
            {activeTab === 'vocabulary' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Key Vocabulary from this Scene</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {vocabularyList.map((word, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-800 rounded-lg p-5 border border-gray-700 hover:border-purple-500 transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-xl font-bold text-purple-400">{word.word}</h4>
                          <p className="text-sm text-gray-400 font-mono">{word.pronunciation}</p>
                        </div>
                        <button
                          onClick={() => {
                            if ('speechSynthesis' in window) {
                              const utterance = new SpeechSynthesisUtterance(word.word);
                              utterance.lang = 'en-US';
                              window.speechSynthesis.speak(utterance);
                            }
                          }}
                          className="text-purple-400 hover:text-purple-300"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>

                      <p className="text-gray-300 mb-3">{word.translation}</p>
                      
                      <div className="p-3 bg-gray-900 rounded-lg">
                        <p className="text-sm text-gray-400 italic">"{word.example}"</p>
                      </div>

                      <div className="mt-3">
                        <span className="px-3 py-1 bg-purple-900 text-purple-300 rounded-full text-xs">
                          {word.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Clips Tab */}
            {activeTab === 'clips' && (
              <div>
                <h3 className="text-xl font-bold mb-6">More Clips Like This</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(movieClips.length > 0 ? movieClips : fallbackMovieClips)
                    .filter(c => c.id !== selectedMovie!.id)
                    .map((clip) => (
                      <div
                        key={clip.id}
                        onClick={() => handleMovieSelect(clip)}
                        className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:bg-gray-700 transition-all group"
                      >
                      <div className="relative h-32 bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                        <div className="text-4xl">{clip.thumbnail}</div>
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                          <Play className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-all" />
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold mb-1">{clip.title}</h4>
                        <p className="text-sm text-gray-400">{clip.scene}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-purple-400">{clip.level}</span>
                          <span className="text-xs text-gray-500">{clip.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
    <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
      {icon}
    </div>
    <p className="text-sm text-gray-600 mb-1">{label}</p>
    <p className="text-2xl font-bold text-gray-800">{value}</p>
  </div>
);

const TabButton = ({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) => (
  <button
    onClick={onClick}
    className={`flex-1 px-6 py-4 font-semibold transition-all border-b-2 ${
      active
        ? 'border-purple-500 text-purple-400'
        : 'border-transparent text-gray-400 hover:text-white'
    }`}
  >
    {label}
  </button>
);

export default FilmShadowing;