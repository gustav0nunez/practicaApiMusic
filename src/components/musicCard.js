import react from "react";
import { Text, View, Image, TouchableOpacity } from "react-native";
import {FontAwesome} from '@expo/vector-icons';
import { style } from "../styles";
import { useState, useEffect } from "react";
import { axiosConfig } from "../axios/axiosconfig";

 const MusicCard = () => {


return (
    <View style={style.card}>
    {/* <Image style={style.cover} /> */}
{/*       
      <View style={style.infoContainer}>
        <Text style={style.title} numberOfLines={1}>{item.name}</Text>
        <Text style={style.artist}>{item.artist}</Text>
      </View> */}

      <TouchableOpacity onPress={() => onToggleFavorite(item)}>
        <FontAwesome 
          name={isFavorite ? 'heart' : 'heart-o'} 
          size={24} 
          color="red" 
        />
      </TouchableOpacity>
    </View>
)}
export default MusicCard;