import React from 'react'
import { StyleSheet, View } from 'react-native'

const index = () => {
  return (
    <View style={styles.parent}>
      <View style={styles.child1}>
        <View style={styles.myChild1}></View>
        <View style={styles.myChild2}></View>
      </View>
      <View style={styles.child2}></View>
      <View style={styles.child3}>
        <View style={styles.sisterChild1}></View>
        <View style={styles.sisterChild2}></View>
      </View>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  parent: {
    flex: 1,
    backgroundColor: 'green',
    flexDirection: 'column'
  },


  child1: {
    backgroundColor: 'red',
    flex: 2
  },
  child2: {
    backgroundColor: 'blue',
    flex: 2
  },
  child3: {
    backgroundColor: 'black',
    flex: 3,
    flexDirection:'row'
  },


  myChild1: {
    flex: 1,
    backgroundColor: 'yellow'
  },
  myChild2: {
    flex: 1,
    backgroundColor: 'white'

  },



  sisterChild1: {
    flex: 1,
    backgroundColor: 'red'
  },
  sisterChild2: {
    flex: 1,
    backgroundColor: 'pink'
  }
})
