import { useState } from "react";
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import { NewAnalysis } from "../types/Analysis";
import { newAnalysis } from "../services/analysis";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { AnalysisNavigation } from "../types/Navigation";

const AnalysisForm = () => {

    const navigation = useNavigation<NavigationProp<AnalysisNavigation>>();

    const [loading, setLoading] = useState<boolean>(false);

    const [formData, setFormData] = useState({
        jobTitle: '',
        jobDescription: ''
    } as NewAnalysis);

    const handleSubmit = async () => {
        try {
            setLoading(true);
            await newAnalysis(formData);
            navigation.goBack();
        } catch (error) {
            throw error;
        }
        finally {
            setLoading(false);
        }
    };
    
    return (
        <KeyboardAvoidingView behavior="padding" style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.centerContainer}>
                    <Text style={styles.title}>Nova Análise</Text>
                    <View style={styles.formContainer}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Título do Trabalho</Text>
                            <TextInput 
                                style={styles.input}
                                placeholder="Digite o título do trabalho" 
                                placeholderTextColor="#999"
                                value={formData.jobTitle} 
                                onChangeText={text => setFormData({...formData, jobTitle: text})}
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Descrição do Trabalho</Text>
                            <TextInput 
                                style={[styles.input, styles.textArea]}
                                placeholder="Digite a descrição do trabalho" 
                                placeholderTextColor="#999"
                                value={formData.jobDescription} 
                                onChangeText={text => setFormData({...formData, jobDescription: text})}
                                multiline
                                numberOfLines={6}
                                textAlignVertical="top"
                            />
                        </View>
                        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
                            <Text style={styles.buttonText}>{loading ? 'Analisando...' : 'Analisar'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    centerContainer: {
        width: '100%',
        maxWidth: 400,
        alignSelf: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#9b59b6',
        textAlign: 'center',
        marginVertical: 20,
    },
    formContainer: {
        padding: 20,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#fff',
    },
    input: {
        borderWidth: 1,
        borderColor: '#9b59b6',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#1a1a1a',
        color: '#fff',
    },
    textArea: {
        minHeight: 120,
    },
    button: {
        backgroundColor: '#9b59b6',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default AnalysisForm;