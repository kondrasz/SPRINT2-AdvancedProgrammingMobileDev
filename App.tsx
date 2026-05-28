import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import { DeteccaoEpi } from './src/types';
import { mockDeteccoes } from './src/data/mockData';
import ListagemScreen from './src/screens/ListagemScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import DetalheScreen from './src/screens/DetalheScreen';

export default function App() {
  const [deteccoes, setDeteccoes] = useState<DeteccaoEpi[]>(mockDeteccoes);
  const [telaAtiva, setTelaAtiva] = useState<'LISTAR' | 'CADASTRAR' | 'DETALHE'>('LISTAR');
  const [deteccaoSelecionada, setDeteccaoSelecionada] = useState<DeteccaoEpi | null>(null);

  const handleSalvarDeteccao = (novaDeteccao: Omit<DeteccaoEpi, 'id'>) => {
    const registro: DeteccaoEpi = {
      id: Date.now(),
      ...novaDeteccao,
    };
    setDeteccoes([registro, ...deteccoes]);
    setTelaAtiva('LISTAR');
  };

  const handleVerDetalhes = (item: DeteccaoEpi) => {
    setDeteccaoSelecionada(item);
    setTelaAtiva('DETALHE');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {telaAtiva === 'LISTAR' && (
        <ListagemScreen 
          dados={deteccoes} 
          onSelecionar={handleVerDetalhes} 
          onNavegarCadastro={() => setTelaAtiva('CADASTRAR')} 
        />
      )}
      
      {telaAtiva === 'CADASTRAR' && (
        <CadastroScreen 
          onSalvar={handleSalvarDeteccao} 
          onVoltar={() => setTelaAtiva('LISTAR')} 
        />
      )}
      
      {telaAtiva === 'DETALHE' && (
        <DetalheScreen 
          item={deteccaoSelecionada} 
          onVoltar={() => setTelaAtiva('LISTAR')} 
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
});