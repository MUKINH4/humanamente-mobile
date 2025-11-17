import { NavigationProp, useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AnalysisCard from "../components/AnalysisCard";
import { getAnalyses } from "../services/analysis";
import { Analysis } from "../types/Analysis";
import { AnalysisNavigation } from "../types/Navigation";

const HomeScreen = () => {

    const [data, setData] = useState<Analysis[]>([]);
    const [refreshing, setRefreshing] = useState<boolean>(false);

    const fetchData = async () => {
        try {
            const analyses = await getAnalyses();
            setData(analyses);
        } catch(e) {
            console.error('Erro ao buscar análises:', e);
        }
    }
    
    useFocusEffect(
        useCallback(() => {
            fetchData();
        }, []),
    );

    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchData();
        setRefreshing(false);
    }

    const navigation = useNavigation<NavigationProp<AnalysisNavigation>>();

    return (
        <>
        <View style={{ flex: 1, backgroundColor: '#000' }}>
            <View>
                <TouchableOpacity style={styles.analysisButton} onPress={() => navigation.navigate('NewAnalysis')}>
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Nova Análise</Text>
                </TouchableOpacity>
            </View>
            {
                data.length === 0 && (
                    <View style={{ width: '90%', borderWidth: 1, borderColor: '#fff', borderRadius: 8, padding: 16, margin: 'auto' }}>
                        <Text style={{ color: '#fff', textAlign: 'center' }}>Nenhuma análise disponível. Crie uma nova análise para começar.</Text>
                    </View>
                )
            }
            <FlatList 
                data={data}
                renderItem={( { item } ) => (
                    <AnalysisCard 
                        analysis={item} 
                        onPress={() => navigation.navigate("TaskScreen", {analysisId: Number.parseInt(item.id)})}
                        onDelete={fetchData}
                    />
                )}
                refreshControl={
                    <RefreshControl 
                        refreshing={refreshing}
                        onRefresh={handleRefresh} 
                    />
                }
            />
        </View>
        </>
    );
}

const styles = StyleSheet.create({
    analysisButton: {
        backgroundColor: '#9b59b6',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        margin: 16,
    },
});
    

export default HomeScreen;