import React from 'react'
import { StyleSheet, View } from 'react-native'

const index = () => {
  return (
    <View style={styles.container}>
      <View style={styles.box1}></View>
      <View style={styles.box2}></View>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent:'flex-end'

  },
  box1: {
    height: 60,
    width: 100,
    backgroundColor: 'red',
  },
  box2: {
    height: 100,
    width: 60,
    backgroundColor: 'blue'
  }
})