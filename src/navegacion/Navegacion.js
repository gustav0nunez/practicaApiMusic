import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import Home from "../Screens/Home";
import Settings from "../Screens/Settings";

const Tab = createBottomTabNavigator();

const MyTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{ tabBarLabel: "Inicio" tabBarIcon: () => {
            
        }}}
        
      />
      <Tab.Screen name="Settings" component={Settings}  options={{tabBarLabel: ""}}/>
    </Tab.Navigator>
  );
};

const Navegacion = () => {
  return (
    <NavigationContainer>
      <MyTabs />
    </NavigationContainer>
  );
};
