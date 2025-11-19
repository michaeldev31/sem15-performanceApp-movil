import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, FlatList } from 'react-native';


const Item = React.memo(({ title }) => {
  return (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
});

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slowApi, setSlowApi] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.info("Iniciando carga de API...");
        const start = Date.now();

        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) throw new Error('Error en la API');
        
        const json = await res.json();
        const duration = Date.now() - start;

        if (duration > 2000) {
          console.warn("API lenta: ", duration, "ms");
          setSlowApi(true);
        }

        //20 items
        setData(json.slice(0, 20));

      } catch (err) {
        console.error("Error capturado: ", err.message);
        setError("No se pudieron cargar los datos de la API.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  
  const renderItem = useCallback(({ item }) => <Item title={item.title} />, []);

  const keyExtractor = useMemo(() => (item) => item.id.toString(), []);

  //carga
  if (loading) return <ActivityIndicator size="large" color="blue" />;
  

  //error
  if(error) return <Text style={{ color: 'red' ,paddingTop: 100}}>{error}</Text>
  

  return (
    <View style={styles.container}>
      {slowApi && <Text style={{ color: 'orange' }}>La API está lenta</Text>}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 10,
    marginVertical: 5,
    width: '90%',
    borderRadius: 5,
  },
  title: {
    fontSize: 16,
  },
});
