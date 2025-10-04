import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface EmptyCardProps {
  message?: string;
  icon?: React.ReactNode;
  loading?: boolean;
}

const EmptyCard: React.FC<EmptyCardProps> = ({
  message = 'No Data',
  icon,
  loading = false,
}) => {
 const renderIcon = () => {
  return <Text style={{ fontSize: 40, marginBottom: 16 }}>😢</Text>;
};


  return (
    <View style={styles.card}>
      {!loading && renderIcon()}
      <Text style={styles.text}>{loading ? icon ?? 'Loading...' : message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
  height: 180,
  width: '90%',
  marginHorizontal: '5%',
  backgroundColor: 'transparent', // fully transparent
  borderWidth: 0, // no border
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
  marginVertical: 30,
}
,
  text: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default EmptyCard;
