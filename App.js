import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PantallaMenu        from './Pantallas/PInicio';
import PantallaOperacion   from './Pantallas/PCalculo';
import PantallaInformacion from './Pantallas/PResultado';

const GestorNavegacion = createNativeStackNavigator();

export default function AppPrincipal() {
  return (
    <NavigationContainer>
      <GestorNavegacion.Navigator
        initialRouteName='Inicio'
        screenOptions={{
          headerStyle:      { backgroundColor: '#90f870' },
          headerTintColor:  '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
        }}
      >
        <GestorNavegacion.Screen name='Inicio'    component={PantallaMenu}        options={{ title: 'Área del Triángulo' }} />
        <GestorNavegacion.Screen name='Calculo'   component={PantallaOperacion}   options={{ title: 'Ingresar Datos' }} />
        <GestorNavegacion.Screen name='Resultado' component={PantallaInformacion} options={{ title: 'Resultado' }} />
      </GestorNavegacion.Navigator>
    </NavigationContainer>
  );
}