import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {getMenuList} from './menuApi';

const MenuGrid = ({show = true, onOpenUrl}) => {
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!show) {
      return;
    }

    const loadMenuList = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await getMenuList();
        setList(data);
      } catch (err) {
        setError(err.message || '菜单加载失败');
      } finally {
        setLoading(false);
      }
    };

    loadMenuList();
  }, [show]);

  if (!show) {
    return null;
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  if (error) {
    return <Text style={styles.error}>{error}</Text>;
  }

  return (
    <FlatList
      data={list}
      keyExtractor={item => String(item.id)}
      numColumns={2}
      scrollEnabled={false}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.container}
      renderItem={({item}) => (
        <TouchableOpacity
          style={styles.item}
          activeOpacity={0.8}
          onPress={() => onOpenUrl && onOpenUrl(item.url)}>
          <Text style={styles.name}>{item.mc}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  row: {
    justifyContent: 'space-between',
  },
  item: {
    width: '48%',
    minHeight: 72,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#edf4ff',
    borderWidth: 1,
    borderColor: '#c8dcff',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f4b8f',
  },
  center: {
    padding: 16,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
  },
  error: {
    margin: 12,
    color: 'red',
  },
});

export default MenuGrid;
