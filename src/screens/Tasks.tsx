import { RouteProp, useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import TaskCard from "../components/TaskCard";
import { getAnalysisById } from "../services/analysis";
import { AnalysisNavigation } from "../types/Navigation";
import { Task } from "../types/Task";

type TaskScreenRouteProp = RouteProp<AnalysisNavigation, 'TaskScreen'>;

const TaskScreen = () => {
    const [data, setData] = useState<Task[]>([]);
    const route = useRoute<TaskScreenRouteProp>();
    const { analysisId } = route.params as { analysisId: number };

    const fetchData = async () => {
        try {
            const response = await getAnalysisById(analysisId);
            console.log('Response', response);
            setData(response.tasks);
        } catch(e) {
            console.error('Erro ao buscar tasks:', e);
        }
    };

    useEffect(() => {
        fetchData();
        console.log(data);
    }, []);
    
    return (
        
        <View style={styles.container}>
            {
                data.length == 0 ? (
                    <View>
                        <Text style={{color: '#fff', textAlign: 'center', marginTop: 50}}>Não há tarefas disponíveis.</Text>
                    </View>
                ) : (

                    <FlatList 
                        data={data} 
                        renderItem={({ item }) => <TaskCard task={item} />}
                        contentContainerStyle={styles.list}
                        keyExtractor={(item, index) => index.toString()}
                    />
                )
            }
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    list: {
        padding: 16,
    },
});

export default TaskScreen;