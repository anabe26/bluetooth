import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import RNBluetoothClassic from 'react-native-bluetooth-classic';

export default function App() {
  const [status, setStatus] = useState('Desconhecido');
  const [respostaServidor, setRespostaServidor] = useState('');

  async function verificarBluetooth() {
    try {
      const habilitado = await RNBluetoothClassic.isBluetoothEnabled();
      const statusAtual = habilitado ? 'Ativo' : 'Desativado';
      setStatus(statusAtual);
      Alert.alert('Bluetooth', statusAtual);

      const response = await fetch('http://10.133.122.78:3000/status', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bluetooth: statusAtual }),
      });

      const data = await response.json();
      console.log('Resposta do servidor:', data);
      setRespostaServidor(data.recebido); 
      
    } catch (error) {
      console.log('Erro:', error);
      Alert.alert('Erro', 'Não foi possível acessar o Bluetooth ou enviar o status');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📡 Status do Bluetooth</Text>

      <View style={styles.card}>
        <Text style={styles.statusLabel}>Situação atual:</Text>
        <Text style={styles.statusValue}>{status}</Text>

        <TouchableOpacity style={styles.button} onPress={verificarBluetooth}>
          <Text style={styles.buttonText}>🔍 Verificar Bluetooth</Text>
        </TouchableOpacity>

        {respostaServidor !== '' && (
          <Text style={styles.resposta}>
            ✅ Status enviado: {respostaServidor}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8C2',
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D4A017',
    marginBottom: 30,
  },
  card: {
    width: '90%',
    backgroundColor: '#FFF9DB',
    padding: 25,
    borderRadius: 18,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    alignItems: 'center'
  },
  statusLabel: {
    fontSize: 18,
    color: '#8A6E00',
  },
  statusValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#D4A017',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#F4C430',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    elevation: 4,
  },
  buttonText: {
    color: '#5A4300',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resposta: {
    fontSize: 16,
    marginTop: 20,
    color: '#5B8A00',
    textAlign: 'center',
  },
});
