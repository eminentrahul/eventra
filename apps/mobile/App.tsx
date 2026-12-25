import React from 'react'; import {View,Text,FlatList,TouchableOpacity,StyleSheet} from 'react-native';
// Screens: Discover, Search/Filters, EventDetail, Checkout, TicketWallet(QR), Saved, Profile; Organizer: MyEvents, CheckInScanner, Attendees; Admin (web-first, mobile approvals).
const events=[{id:'1',title:'Bangalore Tech Summit',city:'Bengaluru',price:'₹1,499'},{id:'2',title:'Indie Music Night',city:'Mumbai',price:'₹799'}];
export default function App(){return(<View style={s.c}><Text style={s.h}>Eventra</Text><Text style={s.sub}>Discover events near you</Text>
<FlatList data={events} keyExtractor={e=>e.id} renderItem={({item})=>(<TouchableOpacity style={s.card}><Text style={s.t}>{item.title}</Text><Text>{item.city} · from {item.price}</Text></TouchableOpacity>)}/>
<Text style={s.tabs}>Discover · Saved · Tickets · Profile</Text></View>)}
const s=StyleSheet.create({c:{flex:1,padding:20,paddingTop:60,backgroundColor:'#fff'},h:{fontSize:32,fontWeight:'800'},sub:{color:'#555',marginBottom:16},card:{padding:16,borderWidth:1,borderColor:'#e5e7eb',borderRadius:16,marginBottom:12},t:{fontSize:18,fontWeight:'700'},tabs:{textAlign:'center',color:'#6d28d9',fontWeight:'700',marginTop:12}});
