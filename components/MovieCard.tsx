import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
  original_language,
  overview,
}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        {/* MOVIE POSTER */}
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://placehold.co/600x400/1a1a1a/ffffff.png",
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />

        {/* MOVIE TITLE LIMIT TO ONE LINE */}
        <Text
          className="text-white font-bold text-sm mt-2 text-center"
          numberOfLines={1}
        >
          {title}
        </Text>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center justify-start gap-x-1">
            {/* RATINGS */}
            <Image source={icons.star} className="size-4" />

            {/* NUMBER OF VOTES */}
            <Text className="text-sx text-white font-bold uppercase">
              {Math.round(vote_average / 2)}
            </Text>
          </View>

          {/* YEAR OF RELEASE */}
          <Text className="text-xs text-light-300 font-medium mt-1">
            {/* {release_date} */}
            {release_date?.split("-")[0]}
          </Text>
        </View>

        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-medium text-light-300 uppercase">
            {original_language}
          </Text>
        </View>

        <View className="flex-row items-center justify-between">
          <Text
            className="text-xs font-medium text-light-300 mt-1 mb-2"
            numberOfLines={3}
          >
            {overview}
          </Text>
        </View>

        {/* TYPE */}
        {/* <View className="flex-row items-center justify-between">
          <Text className="text-xs font-medium text-light-300 uppercase">
            Movie
          </Text>
        </View> */}
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
