/// <reference path="./browser.d.ts" />
/* global document, module, nodes, edges, network, operation, selectedNode, baseNumbers:writable */
/* exported collatzRepeatButton, nodeClear, nodeUpdateGroup, nodeRemove, nodeAddButton, nodeSearchButton */
if (typeof module !== 'undefined') {
    module.exports = { collatz: collatz, collatzReverseOrder: collatzReverseOrder, getGroup: getGroup };
}
var groupMode = '2';
/*
 * コラッツ問題の計算を行う
 * @param  {Number} n 自然数
 * @return {Number}   計算結果
 */
function collatz(n) {
    if (n === 1) {
        return n;
    }
    if (n % 2 === 0) {
        return n / 2;
    }
    else {
        return (n * 3) + 1;
    }
}
/*
 * コラッツ問題の計算を逆から行う
 * @param  {Number} n 自然数
 * @return {Array}   計算結果
 */
function collatzReverseOrder(n) {
    var array = [];
    if (n !== 1) {
        if (((n - 1) / 3) % 2 === 1) {
            if ((n - 1) / 3 !== 1) {
                array.push((n - 1) / 3);
            }
        }
    }
    array.push(n * 2);
    return array;
}
/*
 * 1になるまで追加
 * @param  {Number} n 自然数
 */
function collatzRepeat(n) {
    nodeAdd(n);
    collatzReverseOrder(n).forEach(nodeAdd);
    while (n !== 1) {
        n = collatz(n);
        nodeAdd(n);
        collatzReverseOrder(n).forEach(function (n) {
            nodeAdd(n);
        });
    }
}
/*
 * 選択したnodeから1になるまで追加するボタン
 */
function collatzRepeatButton() {
    if (network.getSelectedNodes().length > 0) {
        var n = network.getSelectedNodes()[0];
        collatzRepeat(n);
    }
}
/*
 * すべてのnodeをクリア
 */
function nodeClear() {
    nodes.clear();
    edges.clear();
    selectedNode.nodeId = null;
    buttonDisableChange(false);
}
/*
 * nodeを追加する
 * @param  {Number} n 自然数
 */
function nodeAdd(n) {
    if (nodes.get(n)) {
        return; //登録済みのnodeは追加しない
    }
    nodes.add([{
            id: n,
            label: n.toString(10),
            group: getGroup(n, groupMode)
        }]);
    if (n !== 1) {
        edges.add([{
                id: n,
                from: String(n),
                to: String(collatz(n)),
                arrows: 'to'
            }]);
    }
}
/*
 * グループ分けをする
 */
function getGroup(n, mode) {
    if (mode === 'prime') {
        return isPrime(n) ? 'prime' : 'other';
    }
    if (mode === 'odd') {
        return getGroupOdd(n);
    }
    return getGroupMod(n, Number(mode));
}
/*
 * 素数かどうかを判定する
 */
function isPrime(n) {
    if (!Number.isSafeInteger(n) || n < 2) {
        return false;
    }
    if (n % 2 === 0) {
        return n === 2;
    }
    for (var i = 3; i * i <= n; i += 2) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
/*
 * nを割った余りを返す
 * @param  {Number} n 自然数
 * @param  {Number} d 除算
 */
function getGroupMod(n, d) {
    return String(n % d);
}
/*
 * 2で割り続けた際のたどり着く奇数を返す
 * @param  {Number} n 自然数
 */
function getGroupOdd(n) {
    while (n % 2 === 0) {
        n = n / 2;
    }
    return String(n);
}
/*
 * 既存のnodeにも追加するnodeにも同じ色分けを使う
 */
function nodeUpdateGroup(mode) {
    groupMode = mode;
    nodes.update(nodes.getIds().map(function (n) { return ({
        id: n,
        group: getGroup(n, groupMode)
    }); }));
}
/*
 * nodeを更新
 * n進法の表記に変換する
 *  * @param  {Number} bn 基数
 */
function nodeUpdateLabelbaseNumbers(bn) {
    baseNumbers = bn;
    nodes.getIds().forEach(function (n) {
        // 割った余りでグループを更新する
        nodes.update({
            id: n,
            label: n.toString(baseNumbers)
        });
    });
}
/*
 * 選択したnodeを削除する
 */
function nodeRemove() {
    var _selectedNode = network.getSelectedNodes();
    nodes.remove(_selectedNode);
    edges.remove(_selectedNode);
    selectedNode.nodeId = null;
    var n = Number(document.getElementById("operation_number").value);
    buttonDisableChange(Boolean(nodes.get(n)));
}
/*
 * inputタグの情報からnodeを追加する
 */
function nodeAddButton() {
    var n = Number(document.getElementById("operation_number").value);
    nodeAdd(n);
    nodeSearch(n);
    buttonDisableChange(Boolean(nodes.get(n)));
}
/*
 * inputタグの情報からnodeを追加する
 */
function nodeSearchButton() {
    var n = Number(document.getElementById("operation_number").value);
    nodeSearch(n);
}
/*
 * nodeIdから対象のnodeを検索しセンター表示
 */
function nodeSearch(n) {
    if (!nodes.get(n)) {
        return;
    }
    //選択したnodeを選択状態にする
    network.setSelection({ nodes: [n] });
    selectedNode.nodeId = n;
    //追加したnodeを中心にする
    network.moveTo({
        position: {
            x: network.getPositions()[n].x,
            y: network.getPositions()[n].y
        },
        animation: {
            duration: 1000,
            easingFunction: 'easeInOutQuad'
        },
        scale: 1
    });
}
/*
 * ボタンの状態を切り替える
 * @param  {Boolean} bool
 */
function buttonDisableChange(bool) {
    if (bool) {
        operation.addButtonDisabled = true;
        operation.removeButtonDisabled = false;
        operation.serachButtonDisabled = false;
    }
    else {
        operation.addButtonDisabled = false;
        operation.removeButtonDisabled = true;
        operation.serachButtonDisabled = true;
    }
}
